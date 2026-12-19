-- Add the site URL setting to an existing v0.1.1 database, without changing its configuration.
BEGIN;
ALTER TABLE IF EXISTS public.site_settings ADD COLUMN IF NOT EXISTS public_url varchar;
ALTER TABLE IF EXISTS prism.site_settings ADD COLUMN IF NOT EXISTS public_url varchar;
COMMIT;
