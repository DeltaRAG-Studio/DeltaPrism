-- Add registration invite code and administrator approval settings.
BEGIN;

DO $$
BEGIN
  IF to_regclass('public.users') IS NOT NULL THEN
    IF to_regtype('public.enum_users_approval_status') IS NULL THEN
      CREATE TYPE public.enum_users_approval_status AS ENUM ('pending', 'approved', 'rejected');
    END IF;
    ALTER TABLE public.users ADD COLUMN IF NOT EXISTS approval_status public.enum_users_approval_status DEFAULT 'approved'::public.enum_users_approval_status;
  END IF;
  IF to_regclass('public.site_settings') IS NOT NULL THEN
    ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS require_registration_invite boolean DEFAULT false;
    ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS registration_invite_code varchar;
    ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS require_registration_approval boolean DEFAULT false;
  END IF;
  IF to_regclass('prism.users') IS NOT NULL THEN
    IF to_regtype('prism.enum_users_approval_status') IS NULL THEN
      CREATE TYPE prism.enum_users_approval_status AS ENUM ('pending', 'approved', 'rejected');
    END IF;
    ALTER TABLE prism.users ADD COLUMN IF NOT EXISTS approval_status prism.enum_users_approval_status DEFAULT 'approved'::prism.enum_users_approval_status;
  END IF;
  IF to_regclass('prism.site_settings') IS NOT NULL THEN
    ALTER TABLE prism.site_settings ADD COLUMN IF NOT EXISTS require_registration_invite boolean DEFAULT false;
    ALTER TABLE prism.site_settings ADD COLUMN IF NOT EXISTS registration_invite_code varchar;
    ALTER TABLE prism.site_settings ADD COLUMN IF NOT EXISTS require_registration_approval boolean DEFAULT false;
  END IF;
END $$;

COMMIT;
