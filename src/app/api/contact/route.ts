import { after } from "next/server";
import { saveLeadToD1 } from "@/pf/lib/leads-d1";
import { clientIp, createRateLimiter, rateLimitResponse } from "@/pf/lib/rate-limit";
import { env } from "@/pf/lib/env";
import { buildContactEmail } from "@/pf/lib/contact-email";

/**
 * Contact endpoint powering the contact console and the consultation modal.
 *
 * Sends the message through Resend's REST API (RESEND_API_KEY, a worker
 * secret) from SENDER_EMAIL (a plain var in wrangler.jsonc), with reply-to set
 * to the visitor. The email is the primary record of an enquiry: when the send
 * fails the route answers 502 and logs the visitor's name and email (never the
 * message body) so the enquiry can be recovered from Cloudflare logs.
 *
 * After the send, the submission is stored in the asnexa-leads D1 database
 * (binding LEADS_DB) with the Resend id, or NULL when the send failed. That
 * write runs after the response and its failure is only logged, never
 * returned to the visitor. Set CONTACT_MIRROR_TO_BACKEND=true to also store it in the Express
 * backend's admin inbox (off by default: the backend sends its own email on
 * POST /messages, which would arrive as a duplicate).
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CONTACT_TO = env.CONTACT_TO_EMAIL || "asnexatechnologies@gmail.com";

const BACKEND_URL = (process.env.NEXT_PUBLIC_API_URL || "")
  .trim()
  .replace(/\/+$/, "");

/**
 * Each submission sends an email and stores a lead, so cap it well below
 * anything a real visitor needs: 5 per IP per 10 minutes. The Workers binding
 * can only count per 10 s or 60 s, so it enforces 5 per 60 s across isolates;
 * the 10-minute window is enforced by Upstash when configured, else per isolate.
 */
const isRateLimited = createRateLimiter({
  name: "contact",
  limit: 5,
  windowMs: 10 * 60_000,
  binding: { name: "CONTACT_RATE_LIMITER", periodSeconds: 60 },
});

const MAX = {
  name: 120,
  email: 200,
  subject: 200,
  message: 5000,
  sourcePage: 300,
  company: 160,
  service: 160,
  budget: 80,
} as const;

function field(body: Record<string, unknown>, key: keyof typeof MAX): string {
  const raw = body[key];
  return typeof raw === "string" ? raw.trim().slice(0, MAX[key]) : "";
}

type ResendResult = { ok: true; id: string } | { ok: false; error: string };

/** One POST to https://api.resend.com/emails, bounded so it cannot hang the request. */
async function sendViaResend(email: {
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
}): Promise<ResendResult> {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: email.from,
        to: [email.to],
        reply_to: email.replyTo,
        subject: email.subject,
        text: email.text,
        html: email.html,
      }),
      signal: AbortSignal.timeout(15000),
    });
    const payload = (await res.json().catch(() => null)) as
      | { id?: string; message?: string; name?: string }
      | null;
    if (!res.ok || !payload?.id) {
      return {
        ok: false,
        error: `HTTP ${res.status} ${payload?.name ?? ""} ${payload?.message ?? ""}`.trim(),
      };
    }
    return { ok: true, id: payload.id };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? `${err.name}: ${err.message}` : String(err) };
  }
}

/** Pathname of the Referer, when it is this site's own page. */
function refererPath(req: Request): string {
  try {
    const ref = new URL(req.headers.get("referer") ?? "");
    return ref.host === new URL(req.url).host ? ref.pathname : "";
  } catch {
    return "";
  }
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

  const lead = {
    name,
    email,
    message,
    company: field(body, "company"),
    service: field(body, "service"),
    budget: field(body, "budget"),
    sourcePage: field(body, "sourcePage") || refererPath(req),
    ip: clientIp(req),
  };
  // Runs after the response: a D1 failure is logged, never returned.
  const storeLead = (resendId: string | null) =>
    after(() => saveLeadToD1({ ...lead, resendId }).then(() => undefined));

  if (!env.RESEND_API_KEY || !env.SENDER_EMAIL) {
    console.error(
      "[contact] RESEND_API_KEY / SENDER_EMAIL not set, enquiry NOT emailed",
      JSON.stringify({ name, email })
    );
    storeLead(null);
    return Response.json(
      { error: "Email is not configured on the server." },
      { status: 503 }
    );
  }

  const result = await sendViaResend({
    from: env.SENDER_EMAIL,
    to: CONTACT_TO,
    replyTo: email,
    ...buildContactEmail({ name, email, subject, message }),
  });

  if (!result.ok) {
    console.error(
      "[contact] Resend send failed, enquiry NOT emailed",
      JSON.stringify({ name, email, error: result.error })
    );
    storeLead(null);
    return Response.json(
      { error: "Could not send the message right now." },
      { status: 502 }
    );
  }

  console.log("[contact] sent", JSON.stringify({ resendId: result.id }));
  storeLead(result.id);

  await mirrorToBackend({ name, email, subject, message });

  return Response.json({ ok: true, message: "Message sent successfully" });
}
