# Docker deployment

Clone the release tag into the deployment directory. Copy `.env.example` to `.env` and configure strong random secrets, database credentials, the Compose project name and the public URL.

```sh
export COMPOSE_PROJECT_NAME=deltaprism
git clone --branch v0.1.5 --depth 1 https://github.com/Deltropy/DeltaPrism.git /www/wwwroot/deltarag.org
cd /www/wwwroot/deltarag.org
cp .env.example .env
# edit .env: POSTGRES_PASSWORD, DATABASE_URL, PAYLOAD_SECRET, NEXT_PUBLIC_SERVER_URL
# SITE_PRESET=blank for a new generic site; SITE_PRESET=deltropy for Deltropy
# DELTAPRISM_IMAGE=ghcr.io/deltropy/deltaprism:v0.1.5
docker compose pull web
docker compose up -d --wait postgres
docker compose run --rm --build init
docker compose up -d --no-build web
```

The `init` container runs Payload in development mode once to create the schema and seed the bundled bilingual articles from `content/`. With `SITE_PRESET=deltropy` it also fills missing default site settings and creates the editable preset pages (`deltropy-*`) for the developer guides and organization page. The seed is idempotent: rerunning it only fills missing items, upgrades untouched preset articles and reports to the linked Markdown version, and never overwrites saved settings, pages, drafts or editor-modified posts. It is an initialization step for a fresh database; back up existing databases and review migrations before upgrading them. The `web` container runs with `NODE_ENV=production`, so schema auto-push is disabled at runtime.

The web service binds to `127.0.0.1:3000`. Put the reverse proxy block in [`nginx/deltarag.org.conf`](nginx/deltarag.org.conf) in front of it, preserving the existing TLS certificate paths, Baota `.well-known` include and HTTPS/HTTP redirects. Keep the `deltaprism_pgdata` and `deltaprism_media` volumes across releases.

GitHub Actions verifies the application and publishes both Linux amd64 and arm64 images to `ghcr.io/deltropy/deltaprism` on version tags. Set `DELTAPRISM_IMAGE=ghcr.io/deltropy/deltaprism:v0.1.5` in `.env` to deploy a published release. The former static-site autopull timer is retired.

## Upgrade Deltropy from v0.1.0

Keep the existing Compose project name, database credentials, media volume and PAYLOAD_SECRET. Set `SITE_PRESET=deltropy` in the existing .env file and verify that the existing PostgreSQL data is in the public schema. Set the image to `ghcr.io/deltropy/deltaprism:v0.1.5`. Copy the existing environment file and back up the database and media volume before the upgrade. Restore the backup in an isolated database and validate the scripts first.

Stop the web service for the maintenance window while keeping PostgreSQL running. From the existing Compose project directory, apply the following scripts with psql error handling enabled.

```sh
docker compose stop web
for migration in deploy/mail-settings.sql deploy/members.sql deploy/hide-admin-entry.sql deploy/public-url.sql deploy/announcements-notified.sql deploy/member-accounts.sql deploy/sender-name.sql deploy/registration-settings.sql deploy/mcp-api-keys.sql deploy/vault-autopublish.sql; do
  docker compose exec -T postgres sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"' < "$migration" || exit 1
done
docker compose pull web
docker compose up -d --no-build web
```

The SQL scripts add fields and tables to the existing public schema. Preserve current rows, IDs, published content, uploads, subscriber data and Vault credentials. Existing navigation choices are preserved. Run the init container only on a fresh instance. Check homepage, newsroom, article pages, members, login, site settings, SMTP configuration, feeds and existing media after startup. If deployment fails, inspect the logs and use the prior image with the retained volumes, or restore the verified backup if a database rollback is necessary.

## Upgrade from v0.1.1

Keep the existing Compose project name, database credentials, media volume and PAYLOAD_SECRET. Back up the database and media volume, restore the backup in an isolated database, and apply the v0.1.3 scripts plus the v0.1.5 scripts before starting the new image.

```sh
docker compose stop web
for migration in deploy/public-url.sql deploy/announcements-notified.sql deploy/member-accounts.sql deploy/sender-name.sql deploy/registration-settings.sql deploy/mcp-api-keys.sql deploy/vault-autopublish.sql; do
  docker compose exec -T postgres sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"' < "$migration" || exit 1
done
docker compose pull web
docker compose up -d --no-build web
```

Set `DELTAPRISM_IMAGE=ghcr.io/deltropy/deltaprism:v0.1.5`. After startup, set the public URL in Site settings, then check homepage announcements, search, `/sitemap.xml`, feeds and mail links on each public host.

## Upgrade from v0.1.2

Set `DELTAPRISM_IMAGE=ghcr.io/deltropy/deltaprism:v0.1.5` in `.env`. Back up the existing database and media volume, then verify `deploy/member-accounts.sql`, `deploy/sender-name.sql`, `deploy/registration-settings.sql`, `deploy/mcp-api-keys.sql` and `deploy/vault-autopublish.sql` on a restored copy before applying them. The member script adds the `member` account role, requires each `members` row to reference a `users` row through `account_id` (unique, not null, cascade on delete), and adds the `allow_member_registration` site setting (default false). It aborts when existing `members` rows are missing an account link, so bind or remove those rows first. Production v0.1.2 has no member rows. The sender script adds the optional `sender_name` column to `mail_settings`.

```sh
docker compose stop web
for migration in deploy/member-accounts.sql deploy/sender-name.sql deploy/registration-settings.sql deploy/mcp-api-keys.sql deploy/vault-autopublish.sql; do
  docker compose exec -T postgres sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"' < "$migration" || exit 1
done
docker compose pull web
docker compose up -d --no-build web
```

After startup, create or edit member profiles in `/admin/collections/members` only by selecting an existing backend account; one account can own at most one member profile. Enable "允许新成员注册" under Site settings → 成员 to show the registration form on `/organization/members`. Registrations create a `member` account and its linked profile automatically; `member` accounts cannot enter `/admin` or read staff collections. Leave the setting off to allow only administrators to create accounts. Set "发件人名称" next to the sender address in Mail settings to control the display name shown by mail clients; subscription confirmations, post notifications and test messages use it and are sent as branded HTML with a plain-text alternative. Check `/product/deltaprism` for the latest release notes block and verify the changelog snapshot in the image matches v0.1.5.

## Upgrade from v0.1.3

Back up the existing database and media volume, set `DELTAPRISM_IMAGE=ghcr.io/deltropy/deltaprism:v0.1.5` in `.env`, and apply the v0.1.5 scripts (see the v0.1.4 → v0.1.5 section below) before pulling and recreating the web container:

```sh
docker compose stop web
for migration in deploy/registration-settings.sql deploy/mcp-api-keys.sql deploy/vault-autopublish.sql; do
  docker compose exec -T postgres sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"' < "$migration" || exit 1
done
docker compose pull web
docker compose up -d --no-build web
```

After startup, verify the footer credit shows `Powered by DeltaPrism v0.1.5` and links to the GitHub repository, `/product/deltaprism` lists `v0.1.5`, `/admin` shows the task dashboard and the drag-and-drop media uploader, and `/organization/graph` renders the knowledge graph. Follow the next sections to make the developer guides and organization page editable in Payload and to upgrade untouched preset articles to the linked Markdown version.

## Preset pages in existing Deltropy installations

No SQL migration is required for editable preset pages or the default site settings. Until `pnpm seed` runs against an existing database, the developer guides and organization page keep rendering their built-in content. To make them editable in `/admin/collections/pages`, back up the database and run `pnpm seed` once from a development checkout with `SITE_PRESET=deltropy` and the production `DATABASE_URL` (verify on a restored copy first). It only creates missing `deltropy-*` pages, fills empty site settings, and upgrades untouched preset articles and reports to the linked Markdown version; editor-modified posts, drafts, pages and saved values stay unchanged. Preset pages keep their original URLs (`/developers/*`, `/organization`), `/p/deltropy-*` redirects to them with HTTP 308, and unpublishing a preset page takes it offline. The admin console also adds a task dashboard and drag-and-drop multi-file uploads in Media, with alt text defaulting to the filename when left empty.

## SMTP and public URL update after v0.1.1

Back up the existing database and apply `deploy/public-url.sql` and `deploy/announcements-notified.sql` before starting the updated image. The first migration adds the site URL field in any existing public or prism schema and preserves all saved values. The second records when an announcement first became public. Set the public URL in Site settings under Branding and search, then save SMTP credentials in Mail settings. Links in confirmation and notification emails and all feeds use the saved URL, falling back to the deployment environment when it is empty.

## Upgrade from v0.1.4 to v0.1.5: subscriptions, registration, vault sync, MCP, error pages and knowledge graph

Back up the database and media volume, verify the scripts on a restored copy, then apply them to production:

```sh
docker compose stop web
for migration in deploy/registration-settings.sql deploy/mcp-api-keys.sql deploy/vault-autopublish.sql; do
  docker compose exec -T postgres sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"' < "$migration" || exit 1
done
docker compose pull web
docker compose up -d --no-build web
```

All scripts are idempotent and target both the `public` and `prism` schemas.

- `registration-settings.sql` adds `users.approval_status` (default `approved`, so existing accounts keep working) and the site settings `require_registration_invite`, `registration_invite_code` and `require_registration_approval` (all off by default). Leave the new settings off to keep the previous registration behavior. When "注册需要邀请码" is enabled without any configured code, registration is refused until a code is saved.
- `mcp-api-keys.sql` adds Payload's API key columns (`enable_a_p_i_key`, `api_key`, `api_key_index`) to `users`. Generate a key for an administrator account in `/admin/account` (or the user edit page) and send it as `Authorization: Bearer <key>` or `X-API-Key: <key>`. The MCP server is available at `/api/mcp` (Streamable HTTP) and `/api/mcp/sse` (SSE, messages posted to `/api/mcp/messages`). Only administrator API keys are accepted; editor and member keys receive HTTP 403.
- `vault-autopublish.sql` adds `vault_jobs.auto_publish` (default `false`). New scheduled vault jobs enable "自动发布同步的文章" by default in the admin dialog: pushed notes are published directly instead of staying drafts. Existing jobs keep their previous draft-only behavior until the option is saved.

Email subscriptions no longer require clicking a confirmation link: a submitted address becomes active immediately and receives a welcome email branded with the site name, logo and public URL from Site settings, plus an "退订" button. Repeating an active address returns the "already subscribed" prompt without sending another email. All submitted addresses are listed in `/admin/collections/subscribers` (订阅列表).

The media upload failure ("There was a problem while uploading the file.") was caused by the media volume being owned by root while the container runs as `nextjs` (uid 1001). The new image entrypoint repairs ownership of `/app/media` on every start before dropping privileges, so existing volumes are fixed automatically and no manual `chown` is needed. The media library also accepts non-media files (Markdown, JSON, Office documents, archives, and similar) while still rejecting executables, HTML and script files.

The Obsidian Vault dialog exports every post, including drafts and posts without a vault path (written to `Posts/<slug>.md`, rich text converted to Markdown), and lets you pick the export language. The scheduled Git sync pulls pushed changes and, with auto-publish enabled, publishes them; posts without a vault path are linked instead of conflicting.

Published articles support Obsidian-style bidirectional links: `[[note]]` and relative or `/news/...` links resolve to internal links, and each article lists outgoing links (`本文引用`) and backlinks (`反向链接`) with the surrounding context. Non-media files referenced in Markdown render as file cards with a preview dialog (inline PDF, UTF-8 text preview, localized fallback hints) and a download button. The Organization menu gains a Knowledge Graph page at `/organization/graph` that visualizes published articles and referenced attachments as an interactive force-directed graph with search, category filters, an attachment toggle, fullscreen mode and a details panel for links, backlinks and attachments. Existing Deltropy databases get the menu entry automatically; to hide it, add a hidden `/organization/graph` link in Site settings → Navigation. Deltropy preset articles and reports now ship with connected wikilinks and expanded related reading; run `SITE_PRESET=deltropy pnpm seed` once from a development checkout (after backing up) to upgrade untouched preset posts to the linked Markdown version while keeping editor changes and drafts.

Update the Nginx server block from `deploy/nginx/deltarag.org.conf`. The added `proxy_intercept_errors on`, `error_page` entries and internal `location` blocks serve `public/500.html` through `public/504.html` when the upstream fails or times out. Apply the same directives to every server block that proxies to the web container (on the current host both `deltarag.org.conf` and `deltropy.com.conf`), then run `nginx -t && nginx -s reload`.

After startup, verify that a homepage subscription sends a welcome email immediately, a second submission shows "您已订阅" and sends nothing, `/admin/login` shows the "保持登录状态" checkbox, unknown URLs render the branded 404 page, media uploads succeed for images and non-media files, `/admin/account` can generate an API key that authenticates `POST /api/mcp`, the Vault dialog exports all posts in the selected language, the Git job dialog shows the auto-publish option, `/organization/graph` renders the citation graph, articles show backlinks and file cards with working previews, and the preset articles link to each other after running the seed upgrade.
