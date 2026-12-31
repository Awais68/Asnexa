import { claimLeadDelivery, findLeadByKey, markLeadDelivery, saveLeadToD1 } from "@/pf/lib/leads-d1";
import { clientIp, createRateLimiter, rateLimitResponse } from "@/pf/lib/rate-limit";
import { env } from "@/pf/lib/env";
import { buildContactEmail } from "@/pf/lib/contact-email";
import { sendViaResend } from "@/pf/lib/contact-delivery";
import { sanitizeAttribution } from "@/pf/lib/attribution";
import { forwardToCrm } from "@/pf/lib/crm";

/**
 * Contact endpoint powering the contact console and the consultation modal.
 *
 * Sends the message through Resend's REST API (RESEND_API_KEY, a worker
 * secret) from SENDER_EMAIL (a plain var in wrangler.jsonc), with reply-to set
 * to the visitor. The email is the primary record of an enquiry: when the send
 * fails the route answers 502. Logs must not contain visitor-submitted data.
 *
 * The submission is stored first in the asnexa-leads D1 database (binding
 * LEADS_DB), then claimed and delivered with a stable provider idempotency
 * key. Set CONTACT_MIRROR_TO_BACKEND=true to also store it in the Express
 * backend's admin inbox (off by default: the backend sends its own email on
 * POST /messages, which would arrive as a duplicate).
 *
 * Phase 9: the request may carry the visitor's anonymous session id and
 * campaign attribution; both are re-sanitised here and stored on the lead, and
 * the lead is forwarded to an approved CRM only when CRM_WEBHOOK_URL is set.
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
  requireShared: process.env.NODE_ENV === "production",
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
  idempotencyKey: 80,
  sessionId: 64,
  market: 40,
} as const;
const MAX_BODY_BYTES = 16 * 1024;

function field(body: Record<string, unknown>, key: keyof typeof MAX): string {
  const raw = body[key];
  return typeof raw === "string" ? raw.trim().slice(0, MAX[key]) : "";
}

/** Require a browser request to originate from this exact site. */
function isSameOrigin(req: Request): boolean {
  const source = req.headers.get("origin") ?? req.headers.get("referer");
  if (!source) return false;
  try {
    return new URL(source).origin === new URL(req.url).origin;
  } catch {
    return false;
  }
}

/** Parse JSON with a hard byte cap, including requests without Content-Length. */
async function readJsonBody(req: Request): Promise<Record<string, unknown> | null> {
  const contentLength = Number(req.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) return null;
  if (!req.body) return null;

  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_BODY_BYTES) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  try {
    const body: unknown = JSON.parse(new TextDecoder().decode(bytes));
    return body && typeof body === "object" && !Array.isArray(body)
      ? (body as Record<string, unknown>)
      : null;
  } catch {
    return null;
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
  if (!isSameOrigin(req)) {
    return Response.json({ error: "Forbidden." }, { status: 403 });
  }

  const rate = await isRateLimited(clientIp(req));
  if (rate.unavailable) {
    return Response.json({ error: "Enquiry service is temporarily unavailable. Please retry shortly." }, { status: 503 });
  }
  if (rate.limited) {
    return rateLimitResponse(
      "Too many messages. Please wait a few minutes and try again.",
      rate.retryAfter
    );
  }

  const body = await readJsonBody(req);
  if (!body) {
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
  const suppliedKey = field(body, "idempotencyKey");

  if (!name || !email || !message) {
    return Response.json(
      { error: "Name, email, and message are required." },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "That email looks invalid." }, { status: 400 });
  }

  const idempotencyKey = /^[\w-]{16,80}$/.test(suppliedKey) ? suppliedKey : crypto.randomUUID();

  // Phase 9 attribution: campaign metadata only, re-sanitised server-side so a
  // client can never store an unexpected field. The session id is the anonymous
  // key that ties this lead back to the visitor's funnel events.
  const suppliedSessionId = field(body, "sessionId");
  const sessionId = /^[\w-]{16,64}$/.test(suppliedSessionId) ? suppliedSessionId : undefined;
  const attribution = sanitizeAttribution(body.attribution);

  const lead = {
    name,
    email,
    subject,
    message,
    company: field(body, "company"),
    service: field(body, "service"),
    budget: field(body, "budget"),
    sourcePage: field(body, "sourcePage") || refererPath(req),
    ip: clientIp(req),
    sessionId,
    market: field(body, "market"),
    attribution,
  };

  // Local QA can exercise the real form and validation without sending email,
  // writing a lead, or mirroring to another service. This switch is ignored in
  // production, even if an environment variable is accidentally set there.
  if (
    process.env.NODE_ENV === "development" &&
    process.env.CONTACT_EMAIL_PROVIDER === "mock"
  ) {
    console.info("[contact] mock provider accepted one local synthetic submission");
    return Response.json({ ok: true, status: "sent", message: "Message sent successfully" });
  }

  // Commit the lead before calling a provider. A stable client key allows a
  // browser retry after a timeout to resume this same durable record.
  let existing: Awaited<ReturnType<typeof findLeadByKey>>;
  try {
    existing = await findLeadByKey(idempotencyKey);
    if (!existing) {
      const saved = await saveLeadToD1({ ...lead, idempotencyKey, resendId: null });
      if (!saved) throw new Error("D1 insert failed");
      existing = await findLeadByKey(idempotencyKey);
    }
  } catch {
    console.error("[contact] durable lead persistence unavailable");
    return Response.json({ error: "Could not save your enquiry. Please retry." }, { status: 503 });
  }
  if (existing?.delivery_status === "sent") {
    return Response.json({ ok: true, status: "sent", duplicate: true, message: "Message sent successfully" });
  }

  if (!env.RESEND_API_KEY || !env.SENDER_EMAIL) {
    console.error("[contact] provider configuration missing; submission was not emailed");
    return Response.json(
      { error: "Email is not configured on the server." },
      { status: 503 }
    );
  }

  let claimed;
  try {
    claimed = await claimLeadDelivery(idempotencyKey);
  } catch {
    console.error("[contact] could not claim delivery attempt");
    return Response.json({ error: "Could not send the enquiry right now. Please retry." }, { status: 503 });
  }
  if (!claimed) {
    return Response.json({ ok: true, status: "processing", message: "Your enquiry is being delivered." }, { status: 202 });
  }

  const result = await sendViaResend({
    from: env.SENDER_EMAIL,
    to: CONTACT_TO,
    replyTo: email,
    idempotencyKey,
    ...buildContactEmail({ name, email, subject, message }),
  });

  if (!result.ok) {
    // Provider errors can include submitted addresses or message fragments.
    // Keep only a fixed category in application logs.
    console.error("[contact] provider send failed; submission was not emailed");
    try { await markLeadDelivery(idempotencyKey, "failed", null); } catch { /* sending lease remains recoverable */ }
    return Response.json(
      { error: "Could not send the message right now." },
      { status: 502 }
    );
  }

  console.log("[contact] sent", JSON.stringify({ resendId: result.id }));
  try {
    await markLeadDelivery(idempotencyKey, "sent", result.id);
  } catch {
    console.error("[contact] email sent but delivery state update failed");
    return Response.json({ ok: true, status: "sent", message: "Message sent successfully" });
  }

  await mirrorToBackend({ name, email, subject, message });

  // Optional approved-CRM hop. Skipped entirely until CRM_WEBHOOK_URL is set;
  // a CRM failure never changes the response the visitor already earned.
  try {
    await forwardToCrm({
      idempotencyKey,
      receivedAt: new Date().toISOString(),
      lead: {
        name,
        email,
        subject,
        message,
        company: lead.company || undefined,
        service: lead.service || undefined,
        budget: lead.budget || undefined,
        sourcePage: lead.sourcePage || undefined,
        market: lead.market || undefined,
      },
      attribution,
      sessionId,
    });
  } catch {
    console.error("[crm] forward failed unexpectedly");
  }

  return Response.json({ ok: true, status: "sent", message: "Message sent successfully" });
}
