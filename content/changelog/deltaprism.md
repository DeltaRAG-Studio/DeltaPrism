# Changelog

## v0.1.4 — 2026-12-19

### Added

- Deltropy preset pages: `pnpm seed` fills missing default site settings and creates the developer guides and organization page as editable pages (`deltropy-*`) in Payload. Preset pages keep their original routes (`/developers/*`, `/organization`); legacy `/p/deltropy-*` addresses redirect with HTTP 308. Unpublishing a preset page takes it offline, while its slug and deletion stay protected. Existing deployments without seeded pages keep serving the built-in guide content.
- Footer credit now shows the running release version (`Powered by DeltaPrism v0.1.4`), with `DeltaPrism v0.1.4` rendered as a blue link to the GitHub repository. Custom `powered` text in Site settings still renders as entered.
- Admin console task dashboard with quick links to site settings, pages, posts, media and announcements, plus the Obsidian Vault entry.
- Media library drag-and-drop and multi-file uploader with per-file retry; empty alt text defaults to the filename without its extension.
- Compact homepage announcement pill that refreshes every 30 seconds and on focus or visibility change, expanding to show long titles or multiple notices; `/api/home-notices` serves the current list.

### Changed

- Search, sitemap and page titles use the original route for seeded preset pages and skip duplicate navigation hits.
- Site settings in the Deltropy preset display missing defaults in the admin form without writing them until saved.
- Deltropy preset copy in languages other than English and Simplified Chinese falls back to the localized built-in hero text.
- First-account registration through the public member endpoint keeps the `member` role instead of being promoted to admin on a fresh database.
- Admin forms handle proxy and validation failures more clearly: SMTP test validates addresses, prevents duplicate sends and reports failures; Vault uploads and exports report size, login and network errors.

### Deployment

- No schema migration is required for this release. Set `DELTAPRISM_IMAGE=ghcr.io/deltropy/deltaprism:v0.1.4` and recreate the web container.
- Existing Deltropy installations can run `pnpm seed` once from a development checkout with `SITE_PRESET=deltropy` to create the editable preset pages and fill empty site settings; existing content is preserved.

## v0.1.3 — 2026-12-19

### Added

- DeltaPrism product page (`/product/deltaprism`) now shows the latest release notes, refreshed live from the repository `CHANGELOG.md` with a bundled offline snapshot.
- Optional `发件人名称` field in Mail settings. When set, subscription confirmations, post notifications and test messages show this display name alongside the sender address.
- Site setting `允许新成员注册` (Site settings → 成员, default off). When enabled, `/organization/members` shows a registration form that creates a `member` account and a linked member profile; when off, the registration endpoint returns 403.
- `member` role for backend accounts. Member accounts can sign in but cannot access `/admin` or staff collections and APIs.

### Changed

- Outgoing emails (subscription confirmation, published-article notifications and SMTP test messages) use a branded, responsive HTML template with light/dark styling while keeping a plain-text alternative.
- Member profiles now require a unique backend `users` account through the `account` relationship; one account can own at most one profile. Missing accounts and duplicate bindings are rejected, and deleting an account removes its member profile.
- Staff access checks now recognize only `admin` and `editor` accounts (plus the bootstrapped user `id=1`). Write access to collections, site settings, subscribers, media and Vault endpoints is explicitly limited to staff.

### Deployment

- Run `pnpm changelog:sync` before tagging a release so the bundled DeltaPrism changelog snapshot matches `CHANGELOG.md`.
- Existing v0.1.2 databases must apply `deploy/member-accounts.sql` and `deploy/sender-name.sql` after a backup and restore verification. The migration adds the `member` enum value, `members.account_id` (unique, not null, cascading FK), and `site_settings.allow_member_registration` (default false). It aborts when existing `members` rows lack an account link.

## v0.1.2 — 2026-12-19

### Added

- Display active, scheduled announcements on the homepage of both site presets.
- Send `post.published` and `announcement.published` events to enabled webhooks. Webhook URLs must be HTTPS, or HTTP on localhost. Scheduled announcements notify when they become visible.
- Publish `/sitemap.xml` and `/robots.txt`, and set metadataBase plus Open Graph tags from the configured public URL.
- Search products, developer guides, CMS pages, listed members and visible announcements. The blank preset also has site search.
- SMTP test send from Mail settings.
- Configurable public site URL for subscription emails and feeds.

### Changed

- Refresh the bundled DeltaRAG Studio changelog snapshot to v0.3.8 so RSS, search and the offline fallback match the live changelog page.
- Public reads of CMS pages return published records only. Public reads of members return listed profiles only. Webhook settings are admin-only.

### Fixed

- SMTP authorization-code input is writable again, and new credentials stay masked during entry.

### Deployment

- Existing v0.1.1 installations should back up the database, apply `deploy/public-url.sql` and `deploy/announcements-notified.sql`, then start the new image.
- Set the public URL in Site settings so feeds and mail links use the intended host.

## v0.1.1

### Added

- Animated route and CMS loading screens, with article-specific skeletons and reduced-motion support.
- Organization member directory, public member profiles, ordered multi-author attribution and a responsive article contents sidebar.
- Theme-aware light and dark favicons, configurable localized site titles, automatic page titles and a default SEO description for Deltropy.
- CMS option to hide administration links across the public site while preserving direct access to `/admin`.
- SMTP settings with encrypted credentials, confirmation emails, post-publication notifications, unsubscribe links and delivery feedback.
- Explicit `blank` and `deltropy` presets with isolated database schemas, upload directories and sessions.

### Changed

- Fresh installations default to an empty website. Deltropy content and product pages are opt-in.
- News is a top-level navigation item by default.
- RSS, Atom and JSON Feed share published content, configured site metadata and language-specific links.
- Simplified the Chinese subscription label to 信息推送.

### Deployment

- Existing Deltropy installations must set `SITE_PRESET=deltropy` and retain their existing PostgreSQL and media volumes, project name and Payload secret.
- Apply the additive SQL upgrades in `deploy/` for mail settings, members and administration entry visibility before starting the new service.

## v0.1.0 — 2026-12-18

First release of DeltaPrism, the Deltropy website and publishing platform.

- Rebuilt the legacy HTML site using Next.js, Payload CMS and PostgreSQL.
- Introduced the Deltropy identity, animated underwater homepage, scroll-driven door opening and refracted light, responsive navigation and shared theme/language selectors.
- Added individual landing pages for DeltaRAG Studio, DeltaRAG-CLI, DeltaPrism and DeltaSeed, developer guides, animated organization page and newsroom.
- Restored research reports, multilingual editorial content, generated article covers, search and RSS/Atom/JSON feeds.
- Added Markdown, math, Mermaid and Obsidian links, embedded media and attachments.
- Added CMS configuration for branding, navigation, content, products and footer.
- Added vault folder/ZIP/Git import, preview, export, incremental updates, private GitHub/GitLab authentication, scheduled synchronization and manual conflict resolution.
- Fixed hydration errors and WebKit light compositing artifacts.
- Added Docker Compose hosting, browser/unit checks and multi-architecture GHCR release images.

DeltaRAG Studio maintains its own release history at /changelog.
