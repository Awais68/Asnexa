import "server-only";

/**
 * Approved-CRM forward (Phase 9).
 *
 * The site's systems of record are unchanged: the email is the primary record
 * of an enquiry, D1 (`leads`) is the durable record, and the optional Express
 * admin inbox mirror (`CONTACT_MIRROR_TO_BACKEND`) stays as it was. This module
 * adds one optional hop to an external CRM the owner approves.
 *
 * It is **off until configured**: with no `CRM_WEBHOOK_URL` it returns
 * `skipped`, makes no network call and changes nothing. A CRM needs the
 * submitted contact details to create a record, so enabling it means sending
 * name, email, subject and message to that vendor — which is exactly why it
 * stays behind an owner-set server secret and is never a public value.
 *
 * Best effort only: a CRM failure is logged as a fixed category, never blocks
 * or fails the enquiry, and the payload repeats the lead's idempotency key so
 * the receiving CRM can drop duplicates itself.
 */

export type CrmLeadPayload = {
  /** Same key the D1 lead and the email idempotency use. */
  idempotencyKey: string;
  receivedAt: string;
  lead: {
    name: string;
    email: string;
    subject: string;
    message: string;
    company?: string;
    service?: string;
    budget?: string;
    sourcePage?: string;
    /** Declared region code from the project brief (e.g. `middle-east`). */
    market?: string;
  };
  attribution?: {
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    referrer_host?: string;
    landing_page?: string;
  };
  sessionId?: string;
};

export type CrmForwardResult = "skipped" | "sent" | "failed";

const TIMEOUT_MS = 5_000;

export async function forwardToCrm(payload: CrmLeadPayload): Promise<CrmForwardResult> {
  const url = (process.env.CRM_WEBHOOK_URL || "").trim();
  if (!url) return "skipped"; // no approved endpoint configured
  if (!/^https:\/\//i.test(url)) {
    console.error("[crm] webhook url is not https; lead was not forwarded");
    return "failed";
  }

  const secret = (process.env.CRM_WEBHOOK_SECRET || "").trim();
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(secret ? { "x-crm-secret": secret } : {}),
      },
      body: JSON.stringify({
        event: "lead.created",
        source: "asnexa-website",
        idempotencyKey: payload.idempotencyKey,
        receivedAt: payload.receivedAt,
        lead: payload.lead,
        attribution: payload.attribution ?? {},
        sessionId: payload.sessionId ?? null,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) {
      console.error("[crm] webhook rejected the lead", { status: response.status });
      return "failed";
    }
    console.log("[crm] forwarded", JSON.stringify({ idempotencyKey: payload.idempotencyKey }));
    return "sent";
  } catch {
    console.error("[crm] webhook unreachable; lead was not forwarded");
    return "failed";
  }
}
