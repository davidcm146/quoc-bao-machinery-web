#!/usr/bin/env sh
# Releases the current code: database → migrations → build → restart.
# The old version keeps serving visitors while the new one builds.
set -eu
cd "$(dirname "$0")"

if [ ! -f .env ]; then
  echo "deploy/.env is missing: copy deploy/.env.example and fill it in." >&2
  exit 1
fi
set -a
. ./.env
set +a

DEPLOYMENT_ID="$(git rev-parse --short HEAD 2>/dev/null || date +%s)"

echo "==> Database"
docker compose up -d --wait db

echo "==> Migrations"
docker compose --profile tools run --rm --build migrate

echo "==> Build ($DEPLOYMENT_ID)"
# Host network: pages that read the database are prerendered during the build,
# and Postgres listens on the VPS's 127.0.0.1 (see compose.yml).
docker build .. \
  --target runner \
  --network host \
  --tag quoc-bao-app:latest \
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
