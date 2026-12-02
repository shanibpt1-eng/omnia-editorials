#!/usr/bin/env bash
# Build both apps and (re)start them under PM2. Run from the repo root.
# The public storefront is built first, and a failed build of one app does
# not stop the other app from being updated.
set -uo pipefail
cd "$(dirname "$0")/.."
ROOT="$(pwd)"
FAILED=0

start_or_restart() { # name cwd [extra env]
  local name="$1" cwd="$2"
  if pm2 describe "$name" >/dev/null 2>&1; then
    pm2 restart "$name" --update-env
  else
    pm2 start npm --name "$name" --cwd "$cwd" -- start
  fi
}

echo "==> Building public storefront (port 3001)"
cd "$ROOT/oci-platform/apps/web"
# Install only this app; the oci-platform workspace's api/worker packages are not buildable.
if npm ci --workspaces=false && npm run build; then
  start_or_restart omnia-storefront "$ROOT/oci-platform/apps/web"
else
  echo "!! Storefront build FAILED - storefront not restarted"
  FAILED=1
fi

echo "==> Building admin dashboard (port 3000)"
cd "$ROOT"
if npm ci && npm run build; then
  PORT=3000 start_or_restart omnia-web "$ROOT"
else
  echo "!! Dashboard build FAILED - dashboard not restarted"
  FAILED=1
fi

# The build regenerates this tracked file; reset it so the next git pull is clean.
git checkout -- public/output.css 2>/dev/null || true

pm2 save
exit $FAILED
