# Jav4Free website

Nuxt 4 site. Setup, deployment, administrators and statistics are in `README.md`.

## The three repositories

They sit side by side in the same folder and run on the same VPS. The three are public: no secrets,
server addresses or business data in them.

| Repository | What it is |
|---|---|
| `Jav4Free-NodeJS-API-MySQL` | Internal API and database, shared by both sites |
| `Jav4Free-Nuxt3-FrontEnd` | https://jav4free.watch, with the admin area |
| `JavVerse-Nuxt3-FrontEnd` | https://javverse.watch, a copy of the former with its own look, ads and statistics |

**Every change here also goes to JavVerse**, in the same task, except the admin area (`/login`, `/admin`).
Apply it there as its own commit, not with a full merge, which would bring the admin area too.

## Before publishing

- **Pushing `main` deploys to production.** Commit and push only when asked, then follow the run
  (`gh run watch`) and check the live site.
- There are no automated tests: run `npm run build` and try the change in a browser, also on a phone width.
- Check the age notice when touching layouts, the player or the ads: nothing of them loads until it is
  accepted (`composables/useAgeGate.ts`).
- `deploy/nginx.conf` is installed on each deploy: edit it here, never on the server.

## Conventions

- Code, comments, README and commits in English (`feat:`, `fix:`, `style:`, `chore:`); `docs/DESIGN_SYSTEM.md` is in Spanish.
- Use the tokens and `components/ui` of `docs/DESIGN_SYSTEM.md` instead of new colours or buttons.
- A new endpoint of the API reaches the pages only if it is listed in `server/routes/api/[...path].ts`.
- The statistics never get what visitors type (`utils/visitPath.ts`).
