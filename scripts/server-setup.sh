#!/usr/bin/env bash
# One-time setup of the Jav4Free website on the VPS (run as root), after the API's own
# server-setup.sh, which installs Node, pm2, nginx and the firewall:
#   bash server-setup.sh
# Clones the repo into /opt/jav4free-web and deploys it: builds and starts the site, then
# points nginx at it. Only the site is public, not the API. Safe to re-run.
# The DNS of jav4free.watch and www must already point here: the HTTPS certificate is
# requested first, because deploy/nginx.conf needs it.
set -euo pipefail

APP=/opt/jav4free-web
REPO=https://github.com/Kuuzou-cl/Jav4Free-Nuxt3-FrontEnd.git

for cmd in git node pm2 nginx; do
  command -v "$cmd" >/dev/null || { echo "$cmd is missing: run the API's server-setup.sh first"; exit 1; }
done

if [ ! -f /etc/letsencrypt/live/jav4free.watch/fullchain.pem ]; then
  DEBIAN_FRONTEND=noninteractive apt-get install -y -qq certbot python3-certbot-nginx
  # Renewed by certbot.timer, with these same options.
  certbot certonly --nginx --non-interactive --agree-tos --register-unsafely-without-email \
    --cert-name jav4free.watch -d jav4free.watch -d www.jav4free.watch \
    --deploy-hook 'systemctl reload nginx'
fi

[ -d "$APP/.git" ] || git clone --quiet "$REPO" "$APP"
cd "$APP"
bash scripts/deploy.sh
