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

RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/content ./content

RUN mkdir -p /app/media && chown -R nextjs:nodejs /app/media

USER nextjs

EXPOSE 3000

CMD ["node", "server.js"]
