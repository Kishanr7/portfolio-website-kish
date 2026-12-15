# Changelog

All notable changes to this site are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/): a new section or redesign is a minor or major version; a fix or content
update is a patch.

## [Unreleased]

## [2.0.11] - 2026-12-15: Patch Gatsby dependencies

### Security

- Updated Parcel core, cache and dev server reporter to 2.16.4, css-what to 8.1.0, glob to 14.0.6 and file-type to 21.3.4.
- Preserved Gatsby's page discovery and image detection APIs with two small compatibility adapters.

## [2.0.10] - 2026-12-14: Update résumé and certifications

### Fixed

- Updated the two-page résumé and Work section to reflect five AWS and three Microsoft Azure certifications.
- Removed expired Developer and SysOps credentials. All eight listed credentials link to their verification pages.
- Updated all résumé links and required browsers to revalidate the PDF so returning visitors get the latest copy.

## [2.0.9] - 2026-12-14: Cloudflare Web Analytics

### Fixed

- Allowed the standard and versioned Cloudflare Web Analytics beacon paths in the content security policy.
  Analytics reports still go to the site's own endpoint, and Gatsby's inline scripts still require build-time hashes.

## [2.0.8] - 2026-12-14: Cloudflare migration and build hardening

### Changed

- Moved the portfolio to kishanr7.com on Cloudflare Pages and updated the 3 a.m. Incident links.
  The old Netlify site redirects visitors while still serving its retiring service worker.
- Updated Gatsby from 3 to 5, React from 17 to 18 and Node from 18 to 22. Removed unused Markdown and image plugins.

### Fixed

- Restored immediate browser revalidation for the service worker and manifest on the custom domain.
- Added a content security policy with per-build script hashes and blocked framing.
- Restricted Hashnode requests, redirects and article links to the blog. Limited feed size and retained fallback posts.
- Refreshed the lockfile and patched transitive dependencies, including the decoder used by Gatsby's query parser.

## [2.0.7] - 2026-12-12: Footer and app colours

### Fixed

- On phones the footer links wrap without leaving a stray separator.
- Installed as an app, the site uses its current colours, not the old blue and off-white.

## [2.0.6] - 2026-12-12: Ripple

### Added

- Project card for Ripple.

### Removed

- The BugSeed card. The repository stays public.

## [2.0.5] - 2026-12-07: Open to remote, new data tools

### Added

- The intro says I'm open to remote roles or relocation.
- Project cards for qs-migrate and tzskew.
- `/resume.pdf` adds qs-migrate to its projects, with the game and the freelance migration cut to one line each.

### Changed

- Cards run three to a row: qs-migrate, 3 a.m. Incident and lexicon-companion first.

## [2.0.4] - 2026-12-01: "Resume" without accents

### Changed

- The menu, footer and Work section say "Resume" instead of "Résumé", the more common spelling for international
  readers and searches. The PDF link is unchanged (`/resume.pdf`).

### Fixed

- The 2.0.3 entry below now mentions music and gives the final page heights, matching the GitHub release notes.

## [2.0.3] - 2026-11-30: Wider cards, game link, life off the clock

### Changed

- **Wider project cards.** The page frame grows from 960 to 1,088 px, so each card on a laptop is 263 px wide instead of
  231 px. Reading text (intro and Work) stays at 640 px, about 70 characters a line.
- **Even cards.** Shorter lexicon-companion and BugSeed descriptions, so the four cards have six or seven lines each and no
  empty gap at the bottom. Cards are 301 px tall, down from 389 px.
- In the intro, "game" links to 3 a.m. Incident, and one sentence says what I do off the clock: Counter-Strike,
  perfumes and attars, reading (linked to Goodreads) and music. Both ideas came from a reviewer.
- The page is 1,691 px tall on a 1366×768 laptop (2.2 screens) and 2,171 px on a phone (2.6 screens).

## [2.0.2] - 2026-11-29: Shorter page, project cards, new icon

### Changed

- **Less than half the scrolling.** The home page is 1,705 px tall on a 1366×768 laptop (2.2 screens, down from 4,791 px /
  6.2) and 2,090 px on a phone (2.5 screens, down from 5,899 px / 7.0).
- **Projects are cards side by side**: four in a row on laptops, two on tablets, and a swipeable strip on phones (an idea
  from a reviewer). No screenshots, and no release history on the page.
- lexicon-companion and BugSeed are now open source: each card says a little more about how it works and links to its
  source.
- Smaller, tighter text (16 px). One line per role under Work (an idea from a reviewer), with Deloitte and Infosys linked
  and a pointer to the résumé for the rest. The separate Tools section is gone.
- **New site icon:** white "KR" on black, legible at 16 px on light and dark browser tabs.

### Added

- `tools/qa/length.js`: fails if the page grows past about 3 laptop screens (2,400 px at 1366×768) or 3.5 phone screens
  (3,000 px at 390×844).

## [2.0.1] - 2026-11-28: Updated résumé

### Changed

- `/resume.pdf` is the December 2026 résumé: a Projects section with 3 a.m. Incident and goldcheck above the Heroku-to-AWS
  migration, and certifications on three labelled lines so it stays on two pages. Same contact details as before.
- The résumé's LaTeX source is in `resume/MainKishResume.tex` (it builds in Overleaf with `resume.cls`).

## [2.0.0] - 2026-11-28: Recent work first, plainer design

### Added

- **Projects** section after the intro: 3 a.m. Incident (daily SQL mystery game: preview image, what it is, how it is
  built and tested, links to play, source and changelog) and goldcheck (finds the rows that prove AI-written SQL wrong:
  counterexample screenshot, BIRD result, links to source and write-up). Facts come from each repo's README and
  CHANGELOG.
- lexicon-companion and BugSeed, private works in progress, named with one line each and no link.
- **Writing** section back on the page: the latest Hashnode posts (the three-part PII series) with dates.
- `README.md`, crediting Brittany Chiang's v4, which the site started from.
- `tools/qa/`: Playwright checks for 14 screen sizes in Chromium and WebKit with accessibility basics, links and
  link-preview tags, and page speed on a throttled phone.
- `CHANGELOG.md` and `CONTRIBUTING.md`.

### Changed

- **Redesign.** One readable column of text in the reader's system serif, black on white (or light on dark), with plain
  underlined links. Gone: the web fonts, uppercase labels, badges, pills, cards, shadows, stat tiles and arrow icons.
  The page is lighter: about 160 KB on a first visit, down from about 220 KB.
- The intro is written in the first person and links to the newest project. Experience is now **Work**, with the
  independent migration, certifications and award in one short paragraph; the separate "Selected work", "Contact" and
  "Skills" blocks are folded into Work, the intro and a short **Tools** paragraph.
- The 3 a.m. Incident picture is a real screenshot of a case in play, not the game's promo image.
- New link-preview image and favicon to match.
- Every link is at least 40 px tall on touch screens.

### Removed

- The template author's leftover content (`content/` jobs, projects and posts), icons, hooks, images and fonts, none of
  which the page used.

## [1.0.0] - 2026-10-04: Data engineering portfolio

The site as rebuilt around Kishan's own data engineering work in September and October 2026 (commits `407f6e5` to
`3abe8d0`): intro and career results, experience at Deloitte and Infosys, selected work, skills, contact, an updated
résumé, a warm light and dark theme, and the old Gatsby service worker retired.

[unreleased]: https://github.com/Kishanr7/portfolio-website-kish/compare/v2.0.11...HEAD
[2.0.11]: https://github.com/Kishanr7/portfolio-website-kish/compare/v2.0.10...v2.0.11
[2.0.10]: https://github.com/Kishanr7/portfolio-website-kish/compare/v2.0.9...v2.0.10
[2.0.9]: https://github.com/Kishanr7/portfolio-website-kish/compare/v2.0.8...v2.0.9
[2.0.8]: https://github.com/Kishanr7/portfolio-website-kish/compare/v2.0.7...v2.0.8
[2.0.7]: https://github.com/Kishanr7/portfolio-website-kish/compare/v2.0.6...v2.0.7
[2.0.6]: https://github.com/Kishanr7/portfolio-website-kish/compare/v2.0.5...v2.0.6
[2.0.5]: https://github.com/Kishanr7/portfolio-website-kish/compare/v2.0.4...v2.0.5
[2.0.4]: https://github.com/Kishanr7/portfolio-website-kish/compare/v2.0.3...v2.0.4
[2.0.3]: https://github.com/Kishanr7/portfolio-website-kish/compare/v2.0.2...v2.0.3
[2.0.2]: https://github.com/Kishanr7/portfolio-website-kish/compare/v2.0.1...v2.0.2
[2.0.1]: https://github.com/Kishanr7/portfolio-website-kish/compare/v2.0.0...v2.0.1
[2.0.0]: https://github.com/Kishanr7/portfolio-website-kish/compare/3abe8d0...v2.0.0
[1.0.0]: https://github.com/Kishanr7/portfolio-website-kish/tree/3abe8d0
