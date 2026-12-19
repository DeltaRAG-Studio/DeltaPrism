-- Add the auto-publish option to scheduled Obsidian Vault Git sync jobs.
BEGIN;

DO $$
BEGIN
  IF to_regclass('public.vault_jobs') IS NOT NULL THEN
    ALTER TABLE public.vault_jobs ADD COLUMN IF NOT EXISTS auto_publish boolean DEFAULT false;
  END IF;
  IF to_regclass('prism.vault_jobs') IS NOT NULL THEN
    ALTER TABLE prism.vault_jobs ADD COLUMN IF NOT EXISTS auto_publish boolean DEFAULT false;
  END IF;
END $$;

COMMIT;
