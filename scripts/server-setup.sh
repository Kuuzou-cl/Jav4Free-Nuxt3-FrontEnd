#!/usr/bin/env bash
# One-time setup of the Jav4Free website on the VPS (run as root), after the API's own
# server-setup.sh, which installs Node, pm2, nginx and the firewall:
#   bash server-setup.sh
# Clones the repo into /opt/jav4free-web, builds and starts the site, then points nginx
# at it: the site on / and the API on /api/. Safe to re-run.
set -euo pipefail

APP=/opt/jav4free-web
REPO=https://github.com/Kuuzou-cl/Jav4Free-Nuxt3-FrontEnd.git
SITE=/etc/nginx/sites-available/jav4free

for cmd in git node pm2 nginx; do
  command -v "$cmd" >/dev/null || { echo "$cmd is missing: run the API's server-setup.sh first"; exit 1; }
done

[ -d "$APP/.git" ] || git clone --quiet "$REPO" "$APP"
cd "$APP"
bash scripts/deploy.sh

echo "== nginx"
[ ! -f "$SITE" ] || cp "$SITE" "/root/nginx-jav4free.$(date +%Y%m%d%H%M%S).bak"
cp deploy/nginx.conf "$SITE"
ln -sf "$SITE" /etc/nginx/sites-enabled/jav4free
nginx -t -q
systemctl reload nginx
sleep 1
curl -s -o /dev/null -w "site via nginx: HTTP %{http_code}\n" http://127.0.0.1/
curl -s -o /dev/null -w "API via nginx: HTTP %{http_code}\n" http://127.0.0.1/api/
