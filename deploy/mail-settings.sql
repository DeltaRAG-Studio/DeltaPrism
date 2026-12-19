BEGIN;
SET LOCAL search_path TO public;
CREATE TABLE IF NOT EXISTS mail_settings (
  id serial PRIMARY KEY,
  enabled boolean,
  host varchar,
  port numeric DEFAULT 587,
  secure boolean,
  username varchar,
  credential varchar,
  sender varchar,
  notify boolean DEFAULT true,
  updated_at timestamptz(3),
  created_at timestamptz(3)
);
ALTER TABLE subscribers ADD COLUMN IF NOT EXISTS token varchar;
ALTER TABLE subscribers ADD COLUMN IF NOT EXISTS requested timestamptz(3);
ALTER TABLE subscribers ALTER COLUMN active SET DEFAULT false;
CREATE INDEX IF NOT EXISTS subscribers_token_idx ON subscribers (token);
COMMIT;
