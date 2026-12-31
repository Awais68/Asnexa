import { constantTimeEqual } from "@/pf/lib/admin-auth";
import { buildContactEmail } from "@/pf/lib/contact-email";
import { sendViaResend } from "@/pf/lib/contact-delivery";
import { env } from "@/pf/lib/env";
import { forwardToCrm } from "@/pf/lib/crm";
import {
  claimLeadDelivery,
  findRecoverableLeads,
  markLeadDelivery,
} from "@/pf/lib/leads-d1";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CONTACT_TO = env.CONTACT_TO_EMAIL || "asnexatechnologies@gmail.com";

/** Called only by the scheduled Cloudflare Worker using a dedicated secret. */
export async function POST(request: Request) {
  const secret = env.CONTACT_RECOVERY_SECRET;
  if (!secret) return Response.json({ error: "Recovery is not configured." }, { status: 503 });
  const authorization = request.headers.get("authorization") ?? "";
  if (!authorization.startsWith("Bearer ") || !constantTimeEqual(authorization.slice(7), secret)) {
    return Response.json({ error: "Not found." }, { status: 404 });
  }
  if (!env.RESEND_API_KEY || !env.SENDER_EMAIL) {
    console.error("[contact-recovery] provider configuration missing");
    return Response.json({ error: "Recovery provider is not configured." }, { status: 503 });
  }

  let sent = 0;
  let failed = 0;
  try {
    const due = await findRecoverableLeads(3);
    for (const candidate of due) {
      const lead = await claimLeadDelivery(candidate.idempotency_key);
      if (!lead) continue;

      const result = await sendViaResend({
        from: env.SENDER_EMAIL ?? "",
        to: CONTACT_TO,
        replyTo: lead.email,
        idempotencyKey: lead.idempotency_key,
        ...buildContactEmail({
          name: lead.name,
          email: lead.email,
          subject: lead.subject,
          message: lead.message,
        }),
      });
      await markLeadDelivery(lead.idempotency_key, result.ok ? "sent" : "failed", result.ok ? result.id : null);
      if (result.ok) {
        sent++;
        // Same approved-CRM hop as the live path; skipped with no CRM_WEBHOOK_URL.
        try {
          await forwardToCrm({
            idempotencyKey: lead.idempotency_key,
            receivedAt: new Date().toISOString(),
            lead: {
              name: lead.name,
              email: lead.email,
              subject: lead.subject,
              message: lead.message,
              company: lead.company ?? undefined,
              service: lead.service ?? undefined,
              budget: lead.budget ?? undefined,
              market: lead.market ?? undefined,
            },
            attribution: {
              utm_source: lead.utm_source ?? undefined,
              utm_medium: lead.utm_medium ?? undefined,
              utm_campaign: lead.utm_campaign ?? undefined,
              referrer_host: lead.referrer_host ?? undefined,
              landing_page: lead.landing_page ?? undefined,
            },
            sessionId: lead.session_id ?? undefined,
          });
        } catch {
          console.error("[crm] recovery forward failed unexpectedly");
        }
      } else {
        failed++;
      }
    }
  } catch (error) {
    console.error("[contact-recovery] batch failed", {
      name: error instanceof Error ? error.name : "UnknownError",
      sent,
      failed,
    });
    return Response.json({ error: "Recovery batch failed." }, { status: 503 });
  }

  console.info("[contact-recovery] batch complete", { sent, failed });
  return Response.json({ ok: true, sent, failed });
}
