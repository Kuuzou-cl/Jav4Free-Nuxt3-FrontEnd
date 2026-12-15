#!/usr/bin/env bash
# Runs on the VPS on every push to main (via .github/workflows/deploy.yml):
# updates /opt/jav4free-web to origin/main, builds, and reloads the site with zero
# downtime. Each build is copied to releases/<commit>, so the running site is never
# touched while building; if the new release fails its health check, the previous one
# is restored.
# Everything is inside main() so bash parses the whole script before git rewrites it.
set -euo pipefail

activate() {
  ln -sfn "$1" releases/current
  pm2 startOrReload ecosystem.config.js --update-env
}

# /api goes through Nuxt to the API, so it checks both the site and that connection.
healthy() {
  local path status
  for path in / /api/categories/getCategories; do
    status=$(curl -s -o /dev/null -m 15 --retry 5 --retry-delay 2 --retry-all-errors \
      -w '%{http_code}' "http://127.0.0.1:3000$path" || true)
    echo "health check $path: HTTP $status"
    [ "$status" = "200" ] || return 1
  done
}

main() {
  cd /opt/jav4free-web

  echo "== $(date -Is) deploying"
  git fetch --quiet origin main
  git reset --hard --quiet origin/main
  git log -1 --format='commit %h %s'

  npm ci --no-audit --no-fund --loglevel=error
  export NUXT_TELEMETRY_DISABLED=1
  npm run build

  local release previous
  release="$(git rev-parse --short HEAD)-$(date +%Y%m%d%H%M%S)"
  previous=$(readlink releases/current || true)
  mkdir -p releases
  cp -a .output "releases/$release"

  activate "$release"
  sleep 2
  if ! healthy; then
    echo "new release is not healthy"
    if [ -n "$previous" ]; then
      echo "restoring $previous"
      activate "$previous"
    fi
    exit 1
  fi
  pm2 save --force >/dev/null

  # Keep the three newest releases.
  find releases -mindepth 1 -maxdepth 1 -type d -printf '%T@ %p\n' |
    sort -rn | tail -n +4 | cut -d' ' -f2- | xargs -r rm -rf
}

main "$@"
