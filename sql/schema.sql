-- Demo submissions store for the CODEAMANI LABS LLC VAERS-style capability demo.
-- Synthetic data only. Status is received-only in this first cut.
-- Apply against Neon Postgres (direct connection recommended for DDL).

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  confirmation_code TEXT NOT NULL UNIQUE,
  reporter_type TEXT NOT NULL
    CHECK (reporter_type IN ('public', 'healthcare_provider')),
  report_kind TEXT NOT NULL
    CHECK (report_kind IN ('adverse_event', 'vaccine_error_no_ae')),
  payload JSONB NOT NULL,
  status TEXT NOT NULL DEFAULT 'received'
    CHECK (status = 'received'),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS submissions_created_at_idx
  ON submissions (created_at DESC);
