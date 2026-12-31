// ─────────────────────────────────────────────────────────────
// Website enquiries → the `leads` table in the asnexa-leads D1 database
// (binding LEADS_DB, schema in migrations/0001_create_leads.sql).
//
// Called from /api/contact before delivery and by the scheduled recovery
// worker. Storage errors are returned to the caller so delivery cannot be
// reported as durable when the D1 write failed.
// ─────────────────────────────────────────────────────────────

import "server-only";

import { getLeadsDb } from "@/pf/lib/cf-bindings";
import { hashIp } from "@/pf/lib/ip-hash";
import type { LeadAttribution } from "@/pf/lib/attribution";

export type ContactLead = {
  name: string;
  email: string;
  subject: string;
  message: string;
  company?: string;
  service?: string;
  budget?: string;
  sourcePage?: string;
  /** Resend email id; null when the send failed. */
  resendId: string | null;
  ip: string;
  idempotencyKey: string;
  /** Anonymous per-session id shared with the client-side event queue (Phase 9). */
  sessionId?: string;
  /** Region the visitor declared in the project brief, e.g. `middle-east`. */
  market?: string;
  /** Campaign/booking attribution for this session (Phase 9). */
  attribution?: LeadAttribution;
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
    const attribution = lead.attribution;
    const result = await db
      .prepare(
        `INSERT OR IGNORE INTO leads
           (id, created_at, name, email, subject, company, service, budget, message, source_page, resend_id, ip_hash, idempotency_key, delivery_status,
            utm_source, utm_medium, utm_campaign, referrer_host, landing_page, session_id, market)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(
        id,
        new Date().toISOString(),
        lead.name,
        lead.email.toLowerCase(),
        lead.subject,
        nullIfEmpty(lead.company),
        nullIfEmpty(lead.service),
        nullIfEmpty(lead.budget),
        lead.message,
        nullIfEmpty(lead.sourcePage),
        lead.resendId,
        hashIp(lead.ip),
        lead.idempotencyKey,
        nullIfEmpty(attribution?.utm_source),
        nullIfEmpty(attribution?.utm_medium),
        nullIfEmpty(attribution?.utm_campaign),
        nullIfEmpty(attribution?.referrer_host),
        nullIfEmpty(attribution?.landing_page),
        nullIfEmpty(lead.sessionId),
        nullIfEmpty(lead.market)
      )
      .run();
    if (!result.success) return false;
    console.log("[leads] saved", JSON.stringify({ id, resendId: lead.resendId }));
    return true;
  } catch (err) {
    console.error("[leads] could not record website lead in D1", {
      name: err instanceof Error ? err.name : "UnknownError",
    });
    return false;
  }
}

export async function findLeadByKey(key: string): Promise<{ id: string; delivery_status: string; resend_id: string | null } | null> {
  const db = getLeadsDb();
  if (!db) throw new Error("LEADS_DB binding missing");
  return db.prepare("SELECT id, delivery_status, resend_id FROM leads WHERE idempotency_key = ?")
    .bind(key).first();
}

export type RecoverableLead = {
  idempotency_key: string;
  name: string;
  email: string;
  subject: string;
  company: string | null;
  service: string | null;
  budget: string | null;
  message: string;
  // Phase 9: attribution captured when the lead arrived; NULL for leads
  // created before migration 0004.
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  referrer_host?: string | null;
  landing_page?: string | null;
  session_id?: string | null;
  market?: string | null;
};

/** Claim is atomic, so concurrent form retries and scheduled workers cannot race sends. */
export async function claimLeadDelivery(key: string): Promise<RecoverableLead | null> {
  const db = getLeadsDb();
  if (!db) throw new Error("LEADS_DB binding missing");
  const claimed = await db.prepare(
    `UPDATE leads
       SET delivery_status = 'sending', delivery_attempts = delivery_attempts + 1,
           next_attempt_at = datetime('now', '+15 minutes')
     WHERE idempotency_key = ? AND delivery_attempts < 5
       AND delivery_status IN ('pending', 'failed', 'sending')
       AND (next_attempt_at IS NULL OR next_attempt_at <= datetime('now'))`
  ).bind(key).run();
  if (!claimed.success || Number(claimed.meta?.changes ?? 0) !== 1) return null;
  return db.prepare(
    `SELECT idempotency_key, name, email, subject, company, service, budget, message,
            utm_source, utm_medium, utm_campaign, referrer_host, landing_page, session_id, market
       FROM leads WHERE idempotency_key = ?`
  ).bind(key).first<RecoverableLead>();
}

export async function findRecoverableLeads(limit = 10): Promise<RecoverableLead[]> {
  const db = getLeadsDb();
  if (!db) throw new Error("LEADS_DB binding missing");
  const result = await db.prepare(
    `SELECT idempotency_key, name, email, subject, company, service, budget, message
       FROM leads
      WHERE delivery_attempts < 5
        AND delivery_status IN ('pending', 'failed', 'sending')
        AND (next_attempt_at IS NULL OR next_attempt_at <= datetime('now'))
      ORDER BY created_at ASC LIMIT ?`
  ).bind(Math.max(1, Math.min(25, limit))).all<RecoverableLead>();
  return result.results;
}

export async function markLeadDelivery(key: string, status: "sent" | "failed", resendId: string | null) {
  const db = getLeadsDb();
  if (!db) throw new Error("LEADS_DB binding missing");
  const result = await db.prepare(
    `UPDATE leads
        SET delivery_status = ?, resend_id = ?,
            next_attempt_at = CASE
              WHEN ? = 'sent' OR delivery_attempts >= 5 THEN NULL
              WHEN delivery_attempts = 1 THEN datetime('now', '+5 minutes')
              WHEN delivery_attempts = 2 THEN datetime('now', '+15 minutes')
              WHEN delivery_attempts = 3 THEN datetime('now', '+1 hour')
              ELSE datetime('now', '+6 hours') END
      WHERE idempotency_key = ?`
  ).bind(status, resendId, status, key).run();
  if (!result.success) throw new Error("D1 delivery status update failed");
}
