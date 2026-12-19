# Haizad Hamsi

Portfolio site of Haizad Hamsi: freelance software and infrastructure, Subang Jaya.

Next.js static export (React, TypeScript, Tailwind). English at `/`, Malay at `/ms/`, one page per project under `/work/<name>/`. All text lives in `src/content/`.

## Settings

Read only in `src/lib/env.ts`:

- `BASE_PATH`: the folder the site is served from. Default `/portfolio` (the preview address); set it empty for the site root.
- `SITE_INDEX=1`: lets search engines index the site. Without it every page carries `noindex`.
- `SITE_ORIGIN`: the address used in links for search engines and link previews.

On Windows, set `BASE_PATH` from PowerShell, not Git Bash: Git Bash turns `/portfolio` into a Windows path.

## Commands

- `npm run build`: static files in `out/`.
- `npm test`: unit tests.
- `npm run test:build`: builds for both base paths (`out-base/`, `out-root/`) and checks them. It leaves `out/` as the root build, so run `npm run build` again before the browser tests.
- `npx playwright test`: browser tests against `out/`. Use `--workers=2` on a machine short of memory.
- `npm run check`: all of the above, plus `scripts/scan-public.mjs`, which looks for server addresses and login details before anything is published.
- `npm run og`: redraws the link-preview pictures in `public/og/` from a build in `out/`.
- `npm run icons`: redraws the PNG tab and home-screen icons from `public/icon.svg`.
- `npm run test:perf`: scroll smoothness test.
- `LIVE_URL=<address> npx playwright test live`: checks a published copy that is hidden from search (the preview). For the real site add `LIVE_INDEXED=1`.

Node 24 (pinned in `.nvmrc` and `package.json` engines).

## Publishing

Every push to `main` runs `.github/workflows/pages.yml`: the full check, then a build at the site root with `SITE_INDEX=1`, published to GitHub Pages (the repository's Pages source is set to GitHub Actions).
