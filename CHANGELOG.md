# Changelog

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
