# Docker deployment

Clone the release tag into the deployment directory. Copy `.env.example` to `.env` and configure strong random secrets, database credentials, the Compose project name and the public URL.

```sh
export COMPOSE_PROJECT_NAME=deltaprism
git clone --branch v0.1.0 --depth 1 https://github.com/Deltropy/DeltaPrism.git /www/wwwroot/deltarag.org
cd /www/wwwroot/deltarag.org
cp .env.example .env
# edit .env: POSTGRES_PASSWORD, DATABASE_URL, PAYLOAD_SECRET, NEXT_PUBLIC_SERVER_URL
docker compose pull web
docker compose up -d --wait postgres
docker compose run --rm --build init
docker compose up -d --no-build web
```

The `init` container runs Payload in development mode once to create the schema and seed the bundled bilingual articles from `content/`. It is an initialization step for a fresh database; back up existing databases and review migrations before upgrading them. The `web` container runs with `NODE_ENV=production`, so schema auto-push is disabled at runtime.

The web service binds to `127.0.0.1:3000`. Put the reverse proxy block in [`nginx/deltarag.org.conf`](nginx/deltarag.org.conf) in front of it, preserving the existing TLS certificate paths, Baota `.well-known` include and HTTPS/HTTP redirects. Keep the `deltaprism_pgdata` and `deltaprism_media` volumes across releases.

GitHub Actions verifies the application and publishes both Linux amd64 and arm64 images to `ghcr.io/deltropy/deltaprism` on version tags. Set `DELTAPRISM_IMAGE=ghcr.io/deltropy/deltaprism:v0.1.0` in `.env` to deploy a published release. The former static-site autopull timer is retired.
