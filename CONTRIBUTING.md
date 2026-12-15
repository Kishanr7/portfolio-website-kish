# Contributing

This is Kishan Rekhadia's portfolio: a Gatsby 5 site deployed by Cloudflare Pages from `main` to https://kishanr7.com.

## Rules for content

- **Only true, checkable claims.** Every metric, employer, date and project fact must match the resume or the project's
  own README and changelog. If it can't be checked, leave it out.
- **Never link a private repository.** Private projects get a name and one line at most.
- **Keep the template credit** in `README.md` and the `LICENSE` file (MIT).

## Setup

Node 22.24.0 (see `.nvmrc`) and Yarn 1.22.22.

```sh
npx yarn@1.22.22 install --frozen-lockfile
npm test                     # feed validation and query decoding
npx yarn@1.22.22 develop     # http://localhost:8000
npx yarn@1.22.22 build       # production build into public/
npx yarn@1.22.22 serve       # serve the build at http://localhost:9000
```

Set `NODE_VERSION=22.24.0` for Cloudflare Pages preview and production. Use
`npx --yes yarn@1.22.22 install --frozen-lockfile && npm run build` with output directory `public`.
The build script adds hashes for Gatsby's inline scripts to the deployed headers. Running Gatsby directly skips this.
Keep the cache rule for `kishanr7.com/sw.js` and `/manifest.json` on **Respect origin TTL**.
Keep `netlify-redirect` separate from `main`.

When upgrading Gatsby, review the Yarn resolutions and the adapters in `compat/`. Gatsby 5 uses the older
query decoder, callback-based glob and file-type APIs. The glob adapter depends on the patched package under
the alias `glob-modern` to avoid resolving itself. Keep its version in sync with that dependency. Upgrade
Parcel core, cache and dev server reporter together. Run `yarn audit` and `npm test` after dependency changes.

## Checks

Run against `yarn serve` before every pull request, and against the Cloudflare Pages preview and the live site after
merging. They need Playwright with Chromium and WebKit (`npm i playwright && npx playwright install chromium webkit`
in any folder, then point `NODE_PATH` at its `node_modules`).

- `node tools/qa/responsive.js [url] [--shots dir]`: 14 Windows, Mac, Android, iPhone and iPad sizes. No sideways
  scroll, nothing off screen, tap targets at least 40 px, no page errors, and accessibility basics.
- `node tools/qa/links-meta.js [url]`: every link answers 200 and the link-preview tags are present.
- `node tools/qa/length.js [url]`: the page stays short (about 3 laptop screens, 3.5 phone screens).
- `node tools/qa/perf.js [url]`: first and repeat visit on a throttled phone (slow 4G, 4x CPU).

## Changes

- **One branch per change**, cut from `main`, named by type and version: `feat/v2.1.0-short-name`, `fix/v2.0.1-…`.
- **Commits** follow [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `style:`,
  `test:`, `chore:`), with a body explaining why when it isn't obvious.
- **Changelog:** add a section to [CHANGELOG.md](CHANGELOG.md) and bump `version` in `package.json`.
- **Pull request** against `main`, titled `vX.Y.Z: what changed`. The body says what and why, then a Tests line.
- **Merge with a merge commit** (`Merge vX.Y.Z: what changed (#N)`). Merging publishes the site. Head branches are
  deleted automatically.
- **Tag and release:** tag `vX.Y.Z` on the merge commit and publish a GitHub release whose notes are that version's
  changelog section.

## Resume

`static/resume.pdf` is served as `/resume.pdf`. The source is `resume/MainKishResume.tex`, built in Overleaf with `resume.cls`. Replace the PDF
only with a version Kishan has approved.
