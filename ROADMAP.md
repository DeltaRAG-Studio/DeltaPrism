# DeltaPrism Roadmap

> **DeltaPrism** is an open-source, full-stack TypeScript official website & content platform — uniting high-craft landing pages, editorial blog/news feeds, long-form research hubs, and multi-channel push notifications in a single self-hostable stack.

---

## Design Philosophy

DeltaPrism synthesizes four benchmark web design systems into one cohesive, themeable token architecture:

- **OpenAI** — High-density editorial grids, large rounded media cards, restrained monochrome canvas with sharp focal accents, clear top-level information architecture.
- **Apple** — Sticky scroll-driven 3D storytelling (`position: sticky` + scroll scrubbing), cinematic whitespace, frosted compact fixed navigation.
- **Vercel** — Precision 1px structural grids, crisp dark/light surface elevation, fluid micro-interactions, developer-native code & interactive demo blocks.
- **Anthropic** — Calm, readable long-form editorial typography for research papers, benchmark tables, methodology notes, and multi-section table of contents.

---

## Core Architecture

- **Framework**: Next.js 16 (App Router, React 19, TypeScript, `output: "standalone"`)
- **Database**: PostgreSQL 16 (via Drizzle ORM / `@payloadcms/db-postgres`)
- **Dual-Track Content Management**:
  1. **Payload CMS 3 (Embedded in Next.js `/app` + PostgreSQL)** — Visual `/admin` panel, Block-based landing page composer, Blog / News / Announcements, 7-locale field localization, draft/version history, media library, and publish hooks.
  2. **Git + MDX Content Layer (`content/`)** — Version-controlled long-form research studies (`Stage 0`–`Exp 10`), technical docs, and reproducible experiment tables with automatic TOC and bilingual support.
- **Motion & 3D Stack**:
  - `Tailwind CSS v4` + CSS Design Tokens (themeable light/dark/system)
  - `Motion` (`motion/react`) for UI micro-interactions & layout transitions
  - `GSAP + ScrollTrigger` + `Lenis` for sticky scroll-driven choreography
  - Canvas / WebGL (`Three.js` / custom particle shaders) for interactive 3D hero & scroll stages
- **Deployment**: Self-hosted first via multi-stage `Dockerfile` + `docker-compose.yml` (Next.js standalone + PostgreSQL 16 + persistent volumes). Zero Vercel lock-in.

---

## Milestones

### Phase 0 — Foundation & Infrastructure *(Completed)*
- [x] Rename repository to `DeltaPrism` (`DeltaRAG-Studio/DeltaPrism`) and isolate from outer monorepo.
- [x] Archive legacy static site into `legacy/` and migrate static media assets to `public/`.
- [x] Bootstrap Next.js 16 + React 19 + TypeScript + Tailwind CSS v4 (`output: "standalone"`).
- [x] Embed Payload CMS 3 + PostgreSQL adapter (`@payloadcms/db-postgres`) with initial collections (`Users`, `Media`, `Posts`, `Pages`, `Announcements`) and 7-locale configuration (`en`, `zh-CN`, `zh-TW`, `ja`, `de`, `fr`, `es`).
- [x] Build multi-stage `Dockerfile`, `docker-compose.yml`, and `.env.example` with build-time/run-time DB separation.
- [x] Implement Design Tokens, light/dark/system theme provider, 7-language i18n foundation, and the compact frosted fixed header (`54px`).
- [x] Verify `pnpm typecheck` and `pnpm build` pass cleanly without requiring a live DB at build time.

### Phase 1 — Core Landing Experience (100% Legacy Parity + Visual Upgrade) *(Completed)*
- [x] Port all 7-language UI copy (`locales.js` + `extra.js`) into typed i18n dictionaries.
- [x] Migrate Hero section with interactive particle wave canvas (`waves.js` → React component).
- [x] Migrate localized promo video player (`DeltaRAG-75s.mp4` / `DeltaRAG-75s-en.mp4`).
- [x] Migrate interactive contract revision timeline demo (`demo.js` → React + Motion component with date scrubber, auto-play, and highlighter sweep).
- [x] Upgrade Apple-style Sticky 3D Scroll Stage (`objects.js` → GSAP ScrollTrigger + Lenis + high-DPI 3D particle canvas with scroll-scrubbed rotation, zoom, twist, and synchronized narrative beats).
- [x] Migrate Benchmark Evidence cards & interactive Quality/Latency chart switcher (`evidence.js` + `charts.js`).
- [x] Migrate Docker quickstart code snippets (copy-to-clipboard) and homepage latest release preview.

- [x] Blend the home navigation into the underwater scene and render moving schools, rays and refracted sunlight. Keep the DeltaRAG Studio particle wave separate.
- [x] Drive the full-width helix and the 0–96.44% count from the same scroll position. Verify pause, reverse, menu interaction and reduced motion.

### Phase 2 — Research Hub (Git/MDX) & Changelog Engine *(MVP Completed)*
- [x] Build unified content layer (`content/studies/` + `src/lib/content/studies.ts`) and Payload CMS collections.
- [x] Migrate `experiments/` hub and all 11 studies (`Stage 0` through `Exp 10`) into structured Git-versioned files under `content/studies/`.
- [x] Build Anthropic-grade study reader: sticky/mobile TOC with active section tracking, responsive horizontal-scroll tables with sticky first column, 3D particle header per study, and ZH/EN full report switcher.
- [x] Migrate `/changelog` and homepage latest-release preview with live GitHub `CHANGELOG.md` sync + bundled offline snapshot fallback (`content/changelog/snapshot.md`).
- [x] Redirect the 14 archived HTML routes to the homepage, changelog, experiment hub and eleven studies. Playwright verifies one 308 hop, query preservation and a 200 response at each destination.
- [ ] Keep `legacy/` for review until production redirects and user acceptance are confirmed.

### Phase 3 — DeltaPrism Platform: Editorial Blog, Block Composer & Push Engine *(Completed)*
- [x] Build OpenAI-inspired `/news` & `/news/[slug]` (Blog & Announcements) with editorial grid, category filters, featured hero cards, bilingual articles, and reading time.
- [x] Enable Payload Block Composer renderer (`/p/[slug]`) for creating custom landing pages dynamically via `/admin` (Hero, Sticky 3D Stage, Editorial Content).
- [x] Implement Push & Feed engine:
  - Auto-generated `/rss.xml`, `/atom.xml`, and `/feed.json`.
  - Payload `Webhooks` collection & multi-channel dispatcher (Slack, Discord, Feishu, Telegram, Custom JSON).
  - Newsletter `Subscribers` collection, `/api/subscribe`, and `<SubscribeBand />`.
- [x] Unified `⌘K` full-text search modal & `/api/search` across all 11 Studies, News Articles, and Changelog Releases.

### Phase 4 — Open-Source Polish & Release (`v1.0.0`)
- [x] Run `pnpm seed` against a fresh PostgreSQL instance to populate five bilingual posts. Verified a second run makes zero changes. See [setup](docs/self-hosting.md) for the host-side bootstrap before starting the production web image.
- [x] Switch site name, header and footer logo, icons, typography and color tokens with `NEXT_PUBLIC_BRAND`. See [theme presets](docs/themes.md).
- [x] Vitest and Playwright coverage for branding, localized content, mobile and desktop screenshots, scroll progress, fixed header, language, dark mode and Payload.
- [x] Configure [GitHub Actions](.github/workflows/verify.yml) for verification and tag-triggered GHCR builds. Workflow syntax and the Linux platform check were tested locally with complete and incomplete manifest fixtures.
- [ ] Verify a remote CI run and inspect the published amd64 and arm64 manifests before closing the release milestone.
- [x] Update [README](README.md), [self-hosting](docs/self-hosting.md), [theme authoring](docs/themes.md) and [contributing](CONTRIBUTING.md).
