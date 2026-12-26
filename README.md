# Jav4Free-Nuxt3-FrontEnd

Website (Nuxt 4) for the `Jav4Free-NodeJS-API-MySQL` API. Needs Node.js 22 or newer.

## Development

```bash
npm ci
cp .env.example .env
npm run dev            # http://localhost:3000
```

Pages call the API at `/api`, and the Nuxt server forwards those requests to
`NUXT_API_INTERNAL_URL` (`server/routes/api/[...path].ts`). Only the endpoints
the pages use are forwarded.

## Deployment (VPS)

The site runs on the same VPS as the API, in `/opt/jav4free-web` (pm2 on port 3000,
behind nginx). nginx serves only the site.

The site is https://jav4free.watch; HTTP and `www` redirect there, and the server's IP or any
other domain gets no answer. The Let's Encrypt certificate is requested by
`scripts/server-setup.sh` and renewed by `certbot.timer`.

First-time setup, as root, once the API is installed and the DNS points to the server:

```bash
curl -fsSL https://raw.githubusercontent.com/Kuuzou-cl/Jav4Free-Nuxt3-FrontEnd/main/scripts/server-setup.sh -o web-setup.sh
bash web-setup.sh
```

After that, every push to `main` deploys automatically: `.github/workflows/deploy.yml`
connects over SSH with a key that can only run `scripts/deploy.sh`, which pulls `main`,
builds and reloads pm2, and goes back to the previous release if the new one fails its
health check. It also applies `deploy/nginx.conf`. It needs the repository secrets `VPS_HOST`, `VPS_SSH_KEY` and
`VPS_KNOWN_HOSTS` (see the workflow file). The key is not the API's: each repository has
its own. A deploy can also be started by hand from the Actions tab (Run workflow).

### Administrators

They log in at `/login` (last link of the footer). The accounts and sessions are in the database of
the API, whose README tells how to create one (`npm run admin:user` there). The site only keeps the
token of the session, in a cookie (`server/utils/adminSession.ts`). Pages of the admin area use
`middleware: 'admin'`, and the API checks the token in each request.

In development, logging in needs a local API (`NUXT_API_INTERNAL_URL=http://localhost:8080`): the
public `/api` of the VPS does not give the token.

### Visit statistics

[Umami](https://umami.is) runs on the VPS (systemd service `umami`, `127.0.0.1:3001`, with its
own PostgreSQL). Its panel is https://stats.jav4free.watch. `scripts/stats-setup.sh` installs
it, and installs a newer version when `VERSION` changes in it; deploys do not touch it.

The pages (`plugins/visits.client.ts`) send visits and clicks to `/visit`
(`server/routes/visit.post.ts`), which hands them to Umami. There is no Umami script or cookie.
Events, besides the pages:

| Event | When |
|---|---|
| `age-accept`, `age-leave` | Answer to the age notice |
| `play` | First time a video plays |
| `click <part>` | Click on a link of the site; `<part>` is the id or label of its section, nav or list, `to` the address |
| `time-on-page` | Leaving or hiding a page seen for 10 seconds or more, with the `seconds` |

What visitors type in the search boxes is never sent (`utils/visitPath.ts`). `npm run dev` sends
nothing.

A dump of the database is kept in `/var/backups/umami` each day, for 14 days. To restore one:
`gunzip -c <file> | sudo -u postgres psql umami`, on an empty database.

### The API is internal

Only the website is reachable from the internet. The API listens on `127.0.0.1:8080`, nginx
has no route to it, and Nuxt answers `/api/` with just the endpoints listed in
`server/routes/api/[...path].ts` (add new ones there when a page needs them). Browsers do
use `/api/`, so those reads are visible; the rest of the API is not.

`deploy/nginx.conf` is applied by `scripts/deploy.sh` on every deploy. Local development
against the VPS (`NUXT_API_INTERNAL_URL=https://jav4free.watch/api`) goes through that same limited
`/api`.
