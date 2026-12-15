# Jav4Free-Nuxt3-FrontEnd

Website (Nuxt 4) for the `Jav4Free-NodeJS-API-MySQL` API. Needs Node.js 22 or newer.

## Development

```bash
npm ci
cp .env.example .env
npm run dev            # http://localhost:3000
```

Pages call the API at `/api`, and the Nuxt server forwards those requests to
`NUXT_API_INTERNAL_URL` (`server/routes/api/[...path].ts`). Only reads are forwarded.

## Deployment (VPS)

The site runs on the same VPS as the API, in `/opt/jav4free-web` (pm2 on port 3000,
behind nginx). nginx serves the site on `/` and the API on `/api/`.

First-time setup, as root, once the API is installed:

```bash
curl -fsSL https://raw.githubusercontent.com/Kuuzou-cl/Jav4Free-Nuxt3-FrontEnd/main/scripts/server-setup.sh -o web-setup.sh
bash web-setup.sh
```

After that, every push to `main` deploys automatically: `.github/workflows/deploy.yml`
connects over SSH with a key that can only run `scripts/deploy.sh`, which pulls `main`,
builds and reloads pm2, and goes back to the previous release if the new one fails its
health check. It needs the repository secrets `VPS_HOST`, `VPS_SSH_KEY` and
`VPS_KNOWN_HOSTS` (see the workflow file). The key is not the API's: each repository has
its own. A deploy can also be started by hand from the Actions tab (Run workflow).

### Making the API internal

Delete the `location /api/` block from `deploy/nginx.conf` and from
`/etc/nginx/sites-available/jav4free` on the server, then `systemctl reload nginx`.
The site keeps working: Nuxt answers `/api/` with the reads it needs. Local development
against the VPS API keeps working too, through that same limited `/api`.
