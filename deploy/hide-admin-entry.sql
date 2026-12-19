-- Existing Deltropy v0.1.0 installations use the public schema.
BEGIN;
SET LOCAL search_path TO public;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS hide_admin_entry boolean DEFAULT false;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS dark_icon varchar;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS title_zh varchar;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS title_zh_tw varchar;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS title_ja varchar;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS title_de varchar;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS title_fr varchar;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS title_es varchar;
ALTER TABLE site_settings ALTER COLUMN description SET DEFAULT 'Deltropy builds open-source tools for evolving knowledge. Explore DeltaRAG Studio, DeltaRAG-CLI, DeltaPrism, DeltaSeed, and our research and updates.';
COMMIT;
