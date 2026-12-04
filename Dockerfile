# syntax=docker/dockerfile:1

# Production image for the website. Built and run by deploy/compose.yml:
#   migrator  applies database migrations, then exits
#   runner    the website (Next.js standalone server on port 3000)

FROM node:24-alpine AS base
RUN corepack enable
WORKDIR /app
# Secrets are mounted as files (/run/secrets/<NAME>, see deploy/compose.yml) so
# they never show in `docker inspect`; this turns each into an environment
# variable for the process it starts.
COPY --chmod=755 <<'EOF' /usr/local/bin/load-secrets
#!/bin/sh
for file in /run/secrets/*; do
  [ -f "$file" ] && export "$(basename "$file")=$(cat "$file")"
done
exec "$@"
EOF

# ---- Dependencies (also generates the Prisma client) ----------------
FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY prisma.config.ts ./
COPY prisma ./prisma
RUN pnpm install --frozen-lockfile

# ---- Migrations --------------------------------------------------------
FROM deps AS migrator
ENTRYPOINT ["load-secrets"]
CMD ["pnpm", "exec", "prisma", "migrate", "deploy"]

# ---- Build ---------------------------------------------------------------
FROM deps AS builder

ARG SESSION_SECRET=build-only-placeholder-not-for-runtime

COPY . .
# NEXT_PUBLIC_* values are written into the JavaScript at build time.
ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_APP_ENV=production
ARG NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=
# Public URL of the R2 bucket (src/lib/storage/rules.ts `mediaUrl()`) — uploaded
# product/article images 404 at runtime if this is missing from the build.
ARG NEXT_PUBLIC_MEDIA_URL=
ARG DEPLOYMENT_ID=
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_APP_ENV=$NEXT_PUBLIC_APP_ENV \
    NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=$NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION \
    NEXT_PUBLIC_MEDIA_URL=$NEXT_PUBLIC_MEDIA_URL \
    DEPLOYMENT_ID=$DEPLOYMENT_ID \
    NEXT_TELEMETRY_DISABLED=1
# Pages that read the database are prerendered during the build. The connection
# string (it holds the password) is a build secret: available to this step
# only, never stored in an image layer or its history.
RUN --mount=type=secret,id=database_url,env=DATABASE_URL pnpm build

# ---- Runtime -------------------------------------------------------------
FROM node:24-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0
COPY --from=base /usr/local/bin/load-secrets /usr/local/bin/load-secrets
RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs \
 && mkdir -p .next/cache && chown -R nextjs:nodejs .next
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
USER nextjs
EXPOSE 3000
ENTRYPOINT ["load-secrets"]
CMD ["node", "server.js"]
