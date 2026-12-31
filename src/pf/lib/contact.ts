/**
 * Contact form transport.
 *
 * Posts to this app's own /api/contact route, which sends the email through Resend
 * with server-side credentials. Nothing here depends on the Express backend
 * being awake, so a cold Render instance no longer breaks the contact form.
 *
 * Every request also carries the session's anonymous id and campaign
 * attribution (Phase 9), so the lead can be matched back to the funnel events
 * that produced it. Both are session-scoped and contain no personal data.
 */
import { getSessionId } from "@/pf/lib/analytics";
import { getAttribution } from "@/pf/lib/attribution";

export async function sendMessage(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** Optional structured details, stored on the lead in D1. */
  company?: string;
  service?: string;
  budget?: string;
  /** Declared region code from the project brief (Phase 9 market split). */
  market?: string;
  /** Honeypot value, filled only by bots. */
  website?: string;
}) {
  const serialized = JSON.stringify(data);
  const fingerprint = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(serialized));
  const keyName = `contact-request:${Array.from(new Uint8Array(fingerprint), (v) => v.toString(16).padStart(2, "0")).join("")}`;
  const idempotencyKey = sessionStorage.getItem(keyName) ?? crypto.randomUUID();
  sessionStorage.setItem(keyName, idempotencyKey);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // sourcePage is stored on the lead (D1 leads.source_page); sessionId and
      // attribution are stored beside it for event reconciliation.
      body: JSON.stringify({
        ...data,
        idempotencyKey,
        sourcePage: window.location.pathname,
        sessionId: getSessionId(),
        attribution: getAttribution(),
      }),
      signal: controller.signal,
    });
    const payload = (await res.json().catch(() => null)) as
      | { error?: string }
      | null;
    if (!res.ok) {
      throw new Error(payload?.error || `Request failed with status ${res.status}`);
    }
    sessionStorage.removeItem(keyName);
    return payload;
  } finally {
    clearTimeout(timer);
  }
}
