-- Upgrade the existing Deltropy schema. New blank sites use the init container.
BEGIN;
SET LOCAL search_path TO public;
CREATE TABLE IF NOT EXISTS members (
  id serial PRIMARY KEY, name varchar NOT NULL, position varchar,
  avatar_id integer REFERENCES media(id) ON DELETE SET NULL,
  bio varchar, website varchar, listed boolean DEFAULT true, priority numeric DEFAULT 0,
  updated_at timestamptz(3) NOT NULL DEFAULT now(),
  created_at timestamptz(3) NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS members_avatar_idx ON members(avatar_id);
CREATE INDEX IF NOT EXISTS members_updated_at_idx ON members(updated_at);
CREATE INDEX IF NOT EXISTS members_created_at_idx ON members(created_at);
ALTER TABLE payload_locked_documents_rels ADD COLUMN IF NOT EXISTS members_id integer REFERENCES members(id) ON DELETE CASCADE;
CREATE INDEX IF NOT EXISTS payload_locked_documents_rels_members_id_idx ON payload_locked_documents_rels(members_id);
CREATE TABLE IF NOT EXISTS posts_rels (
  id serial PRIMARY KEY, "order" integer, path varchar NOT NULL,
  parent_id integer NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  members_id integer REFERENCES members(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS _posts_v_rels (
  id serial PRIMARY KEY, "order" integer, path varchar NOT NULL,
  parent_id integer NOT NULL REFERENCES _posts_v(id) ON DELETE CASCADE,
  members_id integer REFERENCES members(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS posts_rels_parent_idx ON posts_rels(parent_id);
CREATE INDEX IF NOT EXISTS posts_rels_members_id_idx ON posts_rels(members_id);
CREATE INDEX IF NOT EXISTS posts_rels_order_idx ON posts_rels("order");
CREATE INDEX IF NOT EXISTS posts_rels_path_idx ON posts_rels(path);
CREATE INDEX IF NOT EXISTS _posts_v_rels_parent_idx ON _posts_v_rels(parent_id);
CREATE INDEX IF NOT EXISTS _posts_v_rels_members_id_idx ON _posts_v_rels(members_id);
CREATE INDEX IF NOT EXISTS _posts_v_rels_order_idx ON _posts_v_rels("order");
CREATE INDEX IF NOT EXISTS _posts_v_rels_path_idx ON _posts_v_rels(path);
ALTER TABLE site_settings ALTER COLUMN newsroom SET DEFAULT true;
COMMIT;
