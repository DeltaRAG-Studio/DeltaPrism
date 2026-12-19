-- Add an optional sender display name for outgoing mail.
BEGIN;

DO $$
BEGIN
  IF to_regclass('public.mail_settings') IS NOT NULL THEN
    ALTER TABLE public.mail_settings ADD COLUMN IF NOT EXISTS sender_name varchar;
  END IF;
  IF to_regclass('prism.mail_settings') IS NOT NULL THEN
    ALTER TABLE prism.mail_settings ADD COLUMN IF NOT EXISTS sender_name varchar;
  END IF;
END $$;

COMMIT;
