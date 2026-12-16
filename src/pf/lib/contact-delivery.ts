import "server-only";

import { env } from "@/pf/lib/env";

export type ResendResult = { ok: true; id: string } | { ok: false; error: string };

/** Send one idempotent enquiry email with a bounded provider wait. */
export async function sendViaResend(email: {
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
  idempotencyKey: string;
}): Promise<ResendResult> {
  if (!env.RESEND_API_KEY) return { ok: false, error: "provider_not_configured" };
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "Idempotency-Key": email.idempotencyKey,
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
    const payload = (await response.json().catch(() => null)) as { id?: string } | null;
    if (!response.ok || !payload?.id) return { ok: false, error: `provider_http_${response.status}` };
    return { ok: true, id: payload.id };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.name : "provider_unknown_error" };
  }
}
