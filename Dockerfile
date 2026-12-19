# syntax=docker/dockerfile:1

FROM node:22-alpine AS base
WORKDIR /app
RUN apk add --no-cache libc6-compat && corepack enable pnpm && corepack prepare pnpm@12.26.0 --activate

FROM base AS deps
COPY package.json pnpm-lock.yaml* pnpm-workspace.yaml* ./
RUN pnpm install --frozen-lockfile

FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1
# Placeholder values allow Next.js standalone build without a live database.
ENV DATABASE_URL=postgresql://build:build@localhost:5432/deltaprism
ENV PAYLOAD_SECRET=deltaprism-build-placeholder-secret-32-chars

ARG NEXT_PUBLIC_BRAND=deltropy
ENV NEXT_PUBLIC_BRAND=$NEXT_PUBLIC_BRAND
RUN pnpm build

FROM builder AS initializer
ENV NODE_ENV=development
CMD ["pnpm", "seed"]

FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ARG NEXT_PUBLIC_BRAND=deltropy
ENV NEXT_PUBLIC_BRAND=$NEXT_PUBLIC_BRAND
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

RUN apk add --no-cache su-exec \
  && addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/content ./content
COPY --chmod=755 docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh

RUN mkdir -p /app/media && chown -R nextjs:nodejs /app/media

# The entrypoint starts as root only to repair the ownership of the mounted
# media volume (including volumes created by older images), then drops
# privileges to the nextjs user before running the server.
EXPOSE 3000

ENTRYPOINT ["/usr/local/bin/docker-entrypoint.sh"]
CMD ["node", "server.js"]
