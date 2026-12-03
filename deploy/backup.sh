#!/usr/bin/env sh
# Saves a compressed database dump to deploy/backups/ and keeps the 14 newest.
# Run it daily from cron (see README). Copy the dumps off the VPS too.
set -eu
cd "$(dirname "$0")"
mkdir -p backups

file="backups/db-$(date +%Y%m%d-%H%M%S).sql.gz"
docker compose exec -T db sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" --no-owner' | gzip > "$file"
echo "Saved $file"

# Remove dumps older than the 14 newest.
ls -1t backups/db-*.sql.gz | tail -n +15 | while read -r old; do
  rm -f "backups/$(basename "$old")"
done
