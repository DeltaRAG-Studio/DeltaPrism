-- Record when an announcement first became public and triggered webhooks.
BEGIN;
ALTER TABLE IF EXISTS public.announcements ADD COLUMN IF NOT EXISTS notified_at timestamptz(3);
ALTER TABLE IF EXISTS prism.announcements ADD COLUMN IF NOT EXISTS notified_at timestamptz(3);
COMMIT;
