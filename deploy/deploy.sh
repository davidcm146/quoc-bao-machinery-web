#!/usr/bin/env sh
# Releases the current code: database → migrations → build → restart.
# The old version keeps serving visitors while the new one builds.
set -eu
cd "$(dirname "$0")"

if [ ! -f .env ]; then
  echo "deploy/.env is missing: copy deploy/.env.example and fill in." >&2
  exit 1
fi
set -a
. ./.env
set +a

: "${POSTGRES_PASSWORD:?Set POSTGRES_PASSWORD in deploy/.env}"
: "${SESSION_SECRET:?Set SESSION_SECRET in deploy/.env}"
POSTGRES_USER="${POSTGRES_USER:-quocbao}"
POSTGRES_DB="${POSTGRES_DB:-quoc_bao_machinery}"
DB_PORT="${DB_PORT:-5432}"
# Optional values still need to exist, because each one becomes a Compose secret.
export R2_ACCESS_KEY_ID="${R2_ACCESS_KEY_ID:-}" R2_SECRET_ACCESS_KEY="${R2_SECRET_ACCESS_KEY:-}" CRON_SECRET="${CRON_SECRET:-}"

# How the app and migrations reach the database: inside the Compose network.
export APP_DATABASE_URL="postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@db:5432/${POSTGRES_DB}"

# How the build reaches it: through the port published on the machine.
# On Linux (the VPS) the build shares the host's network; Docker Desktop on a Mac
# runs builds in a VM, which reaches the Mac as host.docker.internal instead.
if [ "$(uname -s)" = "Darwin" ]; then
  BUILD_NETWORK=default
  BUILD_DB_HOST=host.docker.internal
else
  BUILD_NETWORK=host
  BUILD_DB_HOST=127.0.0.1
fi
export BUILD_DATABASE_URL="postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@${BUILD_DB_HOST}:${DB_PORT}/${POSTGRES_DB}"

DEPLOYMENT_ID="$(git rev-parse --short HEAD 2>/dev/null || date +%s)"

echo "==> Database"
docker compose up -d --wait db

echo "==> Migrations"
docker compose --profile tools run --rm --build migrate

echo "==> Build ($DEPLOYMENT_ID)"
# The connection string is a build secret (not a build argument), so it is not
# kept in the image or its history.
docker build .. \
  --target runner \
  --network "$BUILD_NETWORK" \
  --tag quoc-bao-app:latest \
  --secret id=database_url,env=BUILD_DATABASE_URL \
  --build-arg NEXT_PUBLIC_SITE_URL="$NEXT_PUBLIC_SITE_URL" \
  --build-arg NEXT_PUBLIC_APP_ENV="${NEXT_PUBLIC_APP_ENV:-production}" \
  --build-arg NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION="${NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION:-}" \
  --build-arg NEXT_PUBLIC_MEDIA_URL="${NEXT_PUBLIC_MEDIA_URL:-}" \
  --build-arg DATABASE_URL="postgresql://${POSTGRES_USER:-quocbao}:${POSTGRES_PASSWORD}@127.0.0.1:${DB_PORT:-5432}/${POSTGRES_DB:-quoc_bao_machinery}" \
  --build-arg DEPLOYMENT_ID="$DEPLOYMENT_ID"

echo "==> Start"
docker compose up -d --wait app caddy

docker image prune -f >/dev/null
echo "==> Done"
