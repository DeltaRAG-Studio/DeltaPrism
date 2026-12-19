-- Bind member profiles to backend accounts and add the member registration switch.
-- Existing member rows must be linked to a users row before this migration; otherwise it aborts.
DO $$
BEGIN
  IF to_regtype('public.enum_users_role') IS NOT NULL THEN
    ALTER TYPE public.enum_users_role ADD VALUE IF NOT EXISTS 'member';
  END IF;
  IF to_regtype('prism.enum_users_role') IS NOT NULL THEN
    ALTER TYPE prism.enum_users_role ADD VALUE IF NOT EXISTS 'member';
  END IF;
END $$;

BEGIN;

DO $$
BEGIN
  IF to_regclass('public.members') IS NOT NULL THEN
    ALTER TABLE public.members ADD COLUMN IF NOT EXISTS account_id integer REFERENCES public.users(id) ON DELETE CASCADE;
    CREATE UNIQUE INDEX IF NOT EXISTS members_account_id_idx ON public.members(account_id);
    IF EXISTS (SELECT 1 FROM public.members WHERE account_id IS NULL) THEN
      RAISE EXCEPTION 'public.members contains rows without account_id; bind or remove them before upgrading';
    END IF;
    ALTER TABLE public.members ALTER COLUMN account_id SET NOT NULL;
  END IF;
  IF to_regclass('public.site_settings') IS NOT NULL THEN
    ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS allow_member_registration boolean DEFAULT false;
  END IF;
END $$;

DO $$
BEGIN
  IF to_regclass('prism.members') IS NOT NULL THEN
    ALTER TABLE prism.members ADD COLUMN IF NOT EXISTS account_id integer REFERENCES prism.users(id) ON DELETE CASCADE;
    CREATE UNIQUE INDEX IF NOT EXISTS members_account_id_idx ON prism.members(account_id);
    IF EXISTS (SELECT 1 FROM prism.members WHERE account_id IS NULL) THEN
      RAISE EXCEPTION 'prism.members contains rows without account_id; bind or remove them before upgrading';
    END IF;
    ALTER TABLE prism.members ALTER COLUMN account_id SET NOT NULL;
  END IF;
  IF to_regclass('prism.site_settings') IS NOT NULL THEN
    ALTER TABLE prism.site_settings ADD COLUMN IF NOT EXISTS allow_member_registration boolean DEFAULT false;
  END IF;
END $$;

COMMIT;
