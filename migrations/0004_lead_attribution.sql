-- Campaign and booking attribution for website enquiries (Phase 9).
-- Every value is campaign metadata or a session-scoped anonymous id: no IP,
-- no device id, nothing a visitor typed. NULL when the client sent none.
ALTER TABLE leads ADD COLUMN utm_source TEXT;
ALTER TABLE leads ADD COLUMN utm_medium TEXT;
ALTER TABLE leads ADD COLUMN utm_campaign TEXT;
ALTER TABLE leads ADD COLUMN referrer_host TEXT;
ALTER TABLE leads ADD COLUMN landing_page TEXT;
-- Region the visitor declared in the project brief (region code, e.g.
-- middle-east / uk-europe / north-america). Drives the per-market KPI split.
ALTER TABLE leads ADD COLUMN market TEXT;
-- Anonymous per-browser-session id; matches leads.session_id to the client-side
-- analytics queue so events and leads can be reconciled without personal data.
ALTER TABLE leads ADD COLUMN session_id TEXT;

CREATE INDEX IF NOT EXISTS leads_session_id ON leads (session_id);
CREATE INDEX IF NOT EXISTS leads_utm_source ON leads (utm_source, created_at);
