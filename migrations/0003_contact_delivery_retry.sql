-- Bounded automatic retries for enquiries that could not be delivered.
ALTER TABLE leads ADD COLUMN delivery_attempts INTEGER NOT NULL DEFAULT 0;
ALTER TABLE leads ADD COLUMN next_attempt_at TEXT;
ALTER TABLE leads ADD COLUMN subject TEXT NOT NULL DEFAULT 'New enquiry';
CREATE INDEX IF NOT EXISTS leads_delivery_recovery
  ON leads (delivery_status, next_attempt_at, created_at);
