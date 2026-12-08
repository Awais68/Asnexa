// ─────────────────────────────────────────────────────────────
// Website enquiries → the `leads` table in the asnexa-leads D1 database
// (binding LEADS_DB, schema in migrations/0001_create_leads.sql).
//
// Called from /api/contact after the Resend send. It never throws: every
// failure, including a missing binding, is logged with a [leads] prefix and
// the visitor's response is unaffected.
// ─────────────────────────────────────────────────────────────

import "server-only";

import { getLeadsDb } from "@/pf/lib/cf-bindings";
import { hashIp } from "@/pf/lib/ip-hash";

export type ContactLead = {
  name: string;
  email: string;
  message: string;
  company?: string;
  service?: string;
  budget?: string;
  sourcePage?: string;
  /** Resend email id; null when the send failed. */
  resendId: string | null;
  ip: string;
};

const nullIfEmpty = (v: string | undefined) => (v && v.trim() ? v : null);

export async function saveLeadToD1(lead: ContactLead): Promise<boolean> {
  try {
    const db = getLeadsDb();
    if (!db) {
      console.error("[leads] LEADS_DB binding missing: website lead not recorded");
      return false;
    }
    const id = crypto.randomUUID();
    await db
      .prepare(
        `INSERT INTO leads
           (id, created_at, name, email, company, service, budget, message, source_page, resend_id, ip_hash)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(
        id,
        new Date().toISOString(),
        lead.name,
        lead.email.toLowerCase(),
        nullIfEmpty(lead.company),
        nullIfEmpty(lead.service),
        nullIfEmpty(lead.budget),
        lead.message,
        nullIfEmpty(lead.sourcePage),
        lead.resendId,
        hashIp(lead.ip)
      )
      .run();
    console.log("[leads] saved", JSON.stringify({ id, resendId: lead.resendId }));
    return true;
  } catch (err) {
    console.error(
      "[leads] could not record website lead in D1:",
      err instanceof Error ? `${err.name}: ${err.message}` : String(err)
    );
    return false;
  }
}
