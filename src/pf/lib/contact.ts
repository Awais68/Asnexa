/**
 * Contact form transport.
 *
 * Posts to this app's own /api/contact route, which sends the email through Resend
 * with server-side credentials. Nothing here depends on the Express backend
 * being awake, so a cold Render instance no longer breaks the contact form.
 */
export async function sendMessage(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** Optional structured details, stored on the lead in /admin/leads. */
  company?: string;
  service?: string;
  budget?: string;
  /** Honeypot value, filled only by bots. */
  website?: string;
}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: controller.signal,
    });
    const payload = (await res.json().catch(() => null)) as
      | { error?: string }
      | null;
    if (!res.ok) {
      throw new Error(payload?.error || `Request failed with status ${res.status}`);
    }
    return payload;
  } finally {
    clearTimeout(timer);
  }
}
