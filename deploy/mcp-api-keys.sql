-- Add Payload API key fields used for administrator-authenticated MCP access.
BEGIN;

DO $$
BEGIN
  IF to_regclass('public.users') IS NOT NULL THEN
    ALTER TABLE public.users ADD COLUMN IF NOT EXISTS enable_a_p_i_key boolean;
    ALTER TABLE public.users ADD COLUMN IF NOT EXISTS api_key varchar;
    ALTER TABLE public.users ADD COLUMN IF NOT EXISTS api_key_index varchar;
  END IF;
  IF to_regclass('prism.users') IS NOT NULL THEN
    ALTER TABLE prism.users ADD COLUMN IF NOT EXISTS enable_a_p_i_key boolean;
    ALTER TABLE prism.users ADD COLUMN IF NOT EXISTS api_key varchar;
    ALTER TABLE prism.users ADD COLUMN IF NOT EXISTS api_key_index varchar;
  END IF;
END $$;

COMMIT;
