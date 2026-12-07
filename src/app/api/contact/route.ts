import nodemailer from "nodemailer";
import { after } from "next/server";
import { recordLead } from "@/pf/lib/leads";
import { clientIp, createRateLimiter, rateLimitResponse } from "@/pf/lib/rate-limit";
import { env } from "@/pf/lib/env";
import { buildContactEmail } from "@/pf/lib/contact-email";

/**
 * Contact endpoint powering the contact console and the consultation modal.
 *
 * Sends the message straight from this app over SMTP, so delivery no longer
 * depends on the separate Express backend being awake. Credentials come from
 * EMAIL_USER / EMAIL_PASSWORD (a Gmail app password) and never reach the
 * browser. Set CONTACT_MIRROR_TO_BACKEND=true to also store the message in the
 * Express backend's admin inbox (off by default, the backend sends its own
 * email on POST /messages, which would arrive as a duplicate).
 *
 * Every valid submission is also saved as a lead for /admin/leads, even when
 * the email fails, so an enquiry is never lost to an SMTP outage.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CONTACT_TO = env.CONTACT_TO_EMAIL || "asnexatechnologies@gmail.com";

const BACKEND_URL = (process.env.NEXT_PUBLIC_API_URL || "")
  .trim()
  .replace(/\/+$/, "");

/**
 * Each submission sends an email and stores a lead, so cap it well below
 * anything a real visitor needs: 5 per IP per 10 minutes.
 */
const isRateLimited = createRateLimiter({ name: "contact", limit: 5, windowMs: 10 * 60_000 });

const MAX = {
  name: 120,
  email: 200,
  subject: 200,
  message: 5000,
  company: 160,
  service: 160,
  budget: 80,
} as const;

/** App passwords are shown as "abcd efgh ijkl mnop", strip spaces and quotes. */
function normalizePassword(pw?: string): string {
  return (pw || "").replace(/^["']+|["']+$/g, "").replace(/\s+/g, "");
}

function field(body: Record<string, unknown>, key: keyof typeof MAX): string {
  const raw = body[key];
  return typeof raw === "string" ? raw.trim().slice(0, MAX[key]) : "";
}

function transporter() {
  return nodemailer.createTransport({
    host: env.EMAIL_HOST || "smtp.gmail.com",
    port: Number(env.EMAIL_PORT || 465),
    secure: Number(env.EMAIL_PORT || 465) === 465,
    auth: {
      user: env.EMAIL_USER,
      pass: normalizePassword(env.EMAIL_PASSWORD),
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 20000,
  });
}

/** Mirror to the Express backend so the admin inbox keeps a record. */
async function mirrorToBackend(payload: Record<string, string>) {
  if (env.CONTACT_MIRROR_TO_BACKEND !== "true") return;
  if (!BACKEND_URL || BACKEND_URL.includes("localhost")) return;
  try {
    await fetch(`${BACKEND_URL}/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    /* the email is the source of truth, storage is a bonus */
  }
}

export async function POST(req: Request) {
  const rate = await isRateLimited(clientIp(req));
  if (rate.limited) {
    return rateLimitResponse(
      "Too many messages. Please wait a few minutes and try again.",
      rate.retryAfter
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }

  // Honeypot: silently accept anything a bot filled in.
  if (typeof body.website === "string" && body.website.trim()) {
    return Response.json({ ok: true });
  }

  const name = field(body, "name");
  const email = field(body, "email");
  const subject = field(body, "subject") || "New enquiry";
  const message = field(body, "message");

  if (!name || !email || !message) {
    return Response.json(
      { error: "Name, email, and message are required." },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "That email looks invalid." }, { status: 400 });
  }

  // Fire-and-forget: saved after the response, never delays or fails it.
  after(() =>
    recordLead({
      name,
      email,
      subject,
      message,
      company: field(body, "company"),
      service: field(body, "service"),
      budget: field(body, "budget"),
    })
  );

  if (!env.EMAIL_USER || !env.EMAIL_PASSWORD) {
    console.error("EMAIL_USER / EMAIL_PASSWORD not set, contact send disabled");
    return Response.json(
      { error: "Email is not configured on the server." },
      { status: 503 }
    );
  }

  try {
    await transporter().sendMail({
      from: `"Awais Niaz Portfolio" <${env.EMAIL_FROM || env.EMAIL_USER}>`,
      to: CONTACT_TO,
      ...buildContactEmail({ name, email, subject, message }),
    });
  } catch (err) {
    console.error("Contact email send failed:", err);
    return Response.json(
      { error: "Could not send the message right now." },
      { status: 502 }
    );
  }

  await mirrorToBackend({ name, email, subject, message });

  return Response.json({ ok: true, message: "Message sent successfully" });
}
