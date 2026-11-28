# Changelog

All notable changes to this site are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/): a new section or redesign is a minor or major version; a fix or content
update is a patch.

## [Unreleased]

## [2.0.0] - 2026-11-28: Recent work first

### Added

- **Recent projects** section, right after the intro: 3 a.m. Incident (daily SQL mystery game, with its preview image,
  latest release and links to play, source and releases) and goldcheck (finds the rows that prove AI-written SQL wrong,
  with its counterexample screenshot, benchmark result and links to source and write-up).
- Two private projects in progress, lexicon-companion and BugSeed, listed with one line each and no link.
- A small "New" link in the intro that jumps to 3 a.m. Incident.
- **Writing** section back on the page, as a dated list of the latest Hashnode posts (including the PII-on-the-cloud
  series), with the full list one click away.
- Credit to Brittany Chiang's v4 template in the footer, as its licence and author ask.
- `tools/qa/`: Playwright checks for screen sizes and accessibility basics, links and link-preview tags, and page speed on
  a throttled phone.
- `CHANGELOG.md` and `CONTRIBUTING.md`.

### Changed

- Navigation: Projects, Experience, Writing, Contact, Résumé. Contact moved to the end of the page.
- Search and link-preview description mentions the two projects.
- Every link and button is at least 40 px tall on touch screens (brand mark, company links, phone menu, footer links,
  "All articles", "Connect on LinkedIn").

## [1.0.0] - 2026-10-04: Data engineering portfolio

The site as rebuilt around Kishan's own data engineering work in September and October 2026 (commits `407f6e5` to
`3abe8d0`): intro and career results, experience at Deloitte and Infosys, selected work, skills, contact, an updated
résumé, a warm light and dark theme, and the old Gatsby service worker retired.

[unreleased]: https://github.com/Kishanr7/portfolio-website-kish/compare/v2.0.0...HEAD
[2.0.0]: https://github.com/Kishanr7/portfolio-website-kish/compare/3abe8d0...v2.0.0
[1.0.0]: https://github.com/Kishanr7/portfolio-website-kish/tree/3abe8d0
