#!/usr/bin/env bash
# Build script used by Vercel (npm run vercel-build).
# Accepts the variable names the Vercel/Neon integration may create, and prints
# which ones exist (never their values) so a failed build log is easy to read.
set -euo pipefail

for v in DATABASE_URL DATABASE_URL_UNPOOLED POSTGRES_PRISMA_URL POSTGRES_URL POSTGRES_URL_NON_POOLING ADMIN_EMAIL ADMIN_PASSWORD; do
  if [ -n "${!v:-}" ]; then echo "env $v: set"; else echo "env $v: missing"; fi
done

export DATABASE_URL="${DATABASE_URL:-${POSTGRES_PRISMA_URL:-${POSTGRES_URL:-}}}"
if [ -z "$DATABASE_URL" ]; then
  echo "ERROR: no database address. In Vercel: Storage → connect the Neon database to this project (Production + Preview)." >&2
  exit 1
fi
# Migrations need a direct (non-pooled) connection when one is available.
MIGRATE_URL="${DATABASE_URL_UNPOOLED:-${POSTGRES_URL_NON_POOLING:-$DATABASE_URL}}"

npx prisma generate
DATABASE_URL="$MIGRATE_URL" npx prisma migrate deploy

if [ -n "${ADMIN_EMAIL:-}" ]; then
  if [ "${#ADMIN_PASSWORD}" -lt 8 ]; then
    echo "ERROR: ADMIN_PASSWORD must be at least 8 characters." >&2
    exit 1
  fi
  DATABASE_URL="$MIGRATE_URL" npx tsx prisma/seed.ts
else
  echo "ADMIN_EMAIL not set: skipping admin account (add it in Vercel → Settings → Environment Variables)."
fi

npx next build
