# Docker deployment

Clone the release tag into the deployment directory. Copy `.env.example` to `.env` and configure strong random secrets, database credentials, the Compose project name and the public URL.

```sh
export COMPOSE_PROJECT_NAME=deltaprism
git clone --branch v0.1.4 --depth 1 https://github.com/Deltropy/DeltaPrism.git /www/wwwroot/deltarag.org
cd /www/wwwroot/deltarag.org
cp .env.example .env
# edit .env: POSTGRES_PASSWORD, DATABASE_URL, PAYLOAD_SECRET, NEXT_PUBLIC_SERVER_URL
# SITE_PRESET=blank for a new generic site; SITE_PRESET=deltropy for Deltropy
# DELTAPRISM_IMAGE=ghcr.io/deltropy/deltaprism:v0.1.4
docker compose pull web
docker compose up -d --wait postgres
docker compose run --rm --build init
docker compose up -d --no-build web
```

The `init` container runs Payload in development mode once to create the schema and seed the bundled bilingual articles from `content/`. With `SITE_PRESET=deltropy` it also fills missing default site settings and creates the editable preset pages (`deltropy-*`) for the developer guides and organization page. The seed is idempotent: rerunning it only fills missing items and never overwrites saved settings, pages or posts. It is an initialization step for a fresh database; back up existing databases and review migrations before upgrading them. The `web` container runs with `NODE_ENV=production`, so schema auto-push is disabled at runtime.

The web service binds to `127.0.0.1:3000`. Put the reverse proxy block in [`nginx/deltarag.org.conf`](nginx/deltarag.org.conf) in front of it, preserving the existing TLS certificate paths, Baota `.well-known` include and HTTPS/HTTP redirects. Keep the `deltaprism_pgdata` and `deltaprism_media` volumes across releases.

GitHub Actions verifies the application and publishes both Linux amd64 and arm64 images to `ghcr.io/deltropy/deltaprism` on version tags. Set `DELTAPRISM_IMAGE=ghcr.io/deltropy/deltaprism:v0.1.4` in `.env` to deploy a published release. The former static-site autopull timer is retired.

## Upgrade Deltropy from v0.1.0

Keep the existing Compose project name, database credentials, media volume and PAYLOAD_SECRET. Set `SITE_PRESET=deltropy` in the existing .env file and verify that the existing PostgreSQL data is in the public schema. Set the image to `ghcr.io/deltropy/deltaprism:v0.1.4`. Copy the existing environment file and back up the database and media volume before the upgrade. Restore the backup in an isolated database and validate the scripts first.

Stop the web service for the maintenance window while keeping PostgreSQL running. From the existing Compose project directory, apply the following scripts with psql error handling enabled.

```sh
docker compose stop web
for migration in deploy/mail-settings.sql deploy/members.sql deploy/hide-admin-entry.sql deploy/public-url.sql deploy/announcements-notified.sql deploy/member-accounts.sql deploy/sender-name.sql; do
  docker compose exec -T postgres sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"' < "$migration" || exit 1
done
docker compose pull web
docker compose up -d --no-build web
```

The SQL scripts add fields and tables to the existing public schema. Preserve current rows, IDs, published content, uploads, subscriber data and Vault credentials. Existing navigation choices are preserved. Run the init container only on a fresh instance. Check homepage, newsroom, article pages, members, login, site settings, SMTP configuration, feeds and existing media after startup. If deployment fails, inspect the logs and use the prior image with the retained volumes, or restore the verified backup if a database rollback is necessary.

## Upgrade from v0.1.1

Keep the existing Compose project name, database credentials, media volume and PAYLOAD_SECRET. Back up the database and media volume, restore the backup in an isolated database, and apply the v0.1.3 scripts before starting the new image.

```sh
docker compose stop web
for migration in deploy/public-url.sql deploy/announcements-notified.sql deploy/member-accounts.sql deploy/sender-name.sql; do
  docker compose exec -T postgres sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"' < "$migration" || exit 1
done
docker compose pull web
docker compose up -d --no-build web
```

Set `DELTAPRISM_IMAGE=ghcr.io/deltropy/deltaprism:v0.1.4`. After startup, set the public URL in Site settings, then check homepage announcements, search, `/sitemap.xml`, feeds and mail links on each public host.

## Upgrade from v0.1.2

Set `DELTAPRISM_IMAGE=ghcr.io/deltropy/deltaprism:v0.1.4` in `.env`. Back up the existing database and media volume, then verify `deploy/member-accounts.sql` and `deploy/sender-name.sql` on a restored copy before applying them. The member script adds the `member` account role, requires each `members` row to reference a `users` row through `account_id` (unique, not null, cascade on delete), and adds the `allow_member_registration` site setting (default false). It aborts when existing `members` rows are missing an account link, so bind or remove those rows first. Production v0.1.2 has no member rows. The sender script adds the optional `sender_name` column to `mail_settings`.

```sh
docker compose stop web
for migration in deploy/member-accounts.sql deploy/sender-name.sql; do
  docker compose exec -T postgres sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"' < "$migration" || exit 1
done
docker compose pull web
docker compose up -d --no-build web
```

After startup, create or edit member profiles in `/admin/collections/members` only by selecting an existing backend account; one account can own at most one member profile. Enable "允许新成员注册" under Site settings → 成员 to show the registration form on `/organization/members`. Registrations create a `member` account and its linked profile automatically; `member` accounts cannot enter `/admin` or read staff collections. Leave the setting off to allow only administrators to create accounts. Set "发件人名称" next to the sender address in Mail settings to control the display name shown by mail clients; subscription confirmations, post notifications and test messages use it and are sent as branded HTML with a plain-text alternative. Check `/product/deltaprism` for the latest release notes block and verify the changelog snapshot in the image matches v0.1.4.

## Upgrade from v0.1.3

No SQL migration is required. Back up the existing database and media volume, set `DELTAPRISM_IMAGE=ghcr.io/deltropy/deltaprism:v0.1.4` in `.env`, then pull and recreate the web container:

```sh
docker compose pull web
docker compose up -d --no-build web
```

After startup, verify the footer credit shows `Powered by DeltaPrism v0.1.4` and links to the GitHub repository, `/product/deltaprism` lists `v0.1.4`, and `/admin` shows the task dashboard and the drag-and-drop media uploader. Follow the next section if you want the developer guides and organization page to be editable in Payload.

## Preset pages in existing Deltropy installations

No SQL migration is required for editable preset pages or the default site settings. Until `pnpm seed` runs against an existing database, the developer guides and organization page keep rendering their built-in content. To make them editable in `/admin/collections/pages`, back up the database and run `pnpm seed` once from a development checkout with `SITE_PRESET=deltropy` and the production `DATABASE_URL` (verify on a restored copy first). It only creates missing `deltropy-*` pages and fills empty site settings; existing posts, pages and saved values stay unchanged. Preset pages keep their original URLs (`/developers/*`, `/organization`), `/p/deltropy-*` redirects to them with HTTP 308, and unpublishing a preset page takes it offline. The admin console also adds a task dashboard and drag-and-drop multi-file uploads in Media, with alt text defaulting to the filename when left empty.

## SMTP and public URL update after v0.1.1

Back up the existing database and apply `deploy/public-url.sql` and `deploy/announcements-notified.sql` before starting the updated image. The first migration adds the site URL field in any existing public or prism schema and preserves all saved values. The second records when an announcement first became public. Set the public URL in Site settings under Branding and search, then save SMTP credentials in Mail settings. Links in confirmation and notification emails and all feeds use the saved URL, falling back to the deployment environment when it is empty.
