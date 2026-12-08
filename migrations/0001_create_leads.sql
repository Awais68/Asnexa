-- Website enquiries from /api/contact. Written by src/pf/lib/leads-d1.ts.
-- Apply with: npx wrangler d1 migrations apply asnexa-leads --remote
CREATE TABLE IF NOT EXISTS leads (
  id          TEXT PRIMARY KEY,              -- crypto.randomUUID()
  created_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,
  company     TEXT,
  service     TEXT,
  budget      TEXT,
  message     TEXT NOT NULL,
  source_page TEXT,                          -- pathname the form was sent from
  resend_id   TEXT,                          -- NULL when the Resend send failed
  ip_hash     TEXT                           -- sha256(ip + LOG_SALT); NULL without LOG_SALT
);

CREATE INDEX IF NOT EXISTS leads_created_at ON leads (created_at);
CREATE INDEX IF NOT EXISTS leads_email ON leads (email);
