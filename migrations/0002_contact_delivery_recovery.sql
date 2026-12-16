-- Durable request deduplication and delivery state for contact enquiries.
ALTER TABLE leads ADD COLUMN idempotency_key TEXT;
ALTER TABLE leads ADD COLUMN delivery_status TEXT NOT NULL DEFAULT 'pending';
CREATE UNIQUE INDEX IF NOT EXISTS leads_idempotency_key ON leads (idempotency_key);
