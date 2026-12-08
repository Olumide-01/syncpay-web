# Changelog

All notable changes to this project are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project aims
to follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Same-origin BFF proxy (`src/app/api/[...path]/route.ts`) so every `/api/*`
  call the client makes resolves to the backend, not just the four static routes.
- Drips claim file (`FUNDING.json`), GitHub funding config, and grant docs.
- Security response headers (nosniff, referrer policy, frame denial,
  permissions policy, HSTS).
- `CODEOWNERS`, `CHANGELOG.md`, and the maintainer Wave runbook.

### Changed
- Rebranded the product from Mergepay to SyncPay across code, docs, and tests.
- Command palette now focuses the search field synchronously and no longer shows
  a "coming soon" placeholder action.

### Removed
- Internal agent/funding artifacts (`user_task.md`, `03-hygiene-web/`,
  help-wanted stake placeholder).
- Duplicate commented-out block in `CONTRIBUTING.md`.

### Fixed
- Duplicate heading in `SECURITY.md`; `.env.example` typos and network comments.
- Flaky command-palette keyboard test caused by `requestAnimationFrame` focus.

## [0.1.0] - 2026-07-12

### Added
- Initial public release: SEP-10 wallet login, groups & expenses, on-chain
  settlement, treasury mode, SEP-24 anchor on/off-ramp, history export.
