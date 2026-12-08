# SyncPay Backlog — Drips Wave hardening

A dependency-ordered backlog of ~205 **real, independently shippable** changes.
Each row is meant to become exactly one atomic commit / PR (Conventional Commit,
tests updated, CI green). Items marked ✅ were completed during the Drips hardening
pass; everything else is open work.

> **Rule:** never use `--allow-empty`, fake timestamps, or reformat-only commits to
> reach a count. If an item is already done or unnecessary, drop it and replace it
> with a genuine one. Quality of merged PRs — not commit count — is what Drips and
> maintainer reviews score.

Complexity: T = trivial, M = medium, H = high.

## Hygiene & legitimacy (10)

| ID | Task | Cx | Status | Acceptance |
|---|---|---|---|---|
| H-01 | Remove `user_task.md` | T | ✅ | Not tracked; no address outside FUNDING.json |
| H-02 | Remove `03-hygiene-web/` prompt artifact | T | ✅ | Directory gone |
| H-03 | Remove `.github/help-wanted-lane-stake.md` | T | ✅ | File gone |
| H-04 | De-duplicate `SECURITY.md` heading | T | ✅ | Single H1 |
| H-05 | Fix `.env.example` typos/comments | T | ✅ | No "recoomendattion" |
| H-06 | Remove duplicated commented block in CONTRIBUTING | T | ✅ | No commented duplicate |
| H-07 | Add `.github/CODEOWNERS` | T | ✅ | Valid owners file |
| H-08 | Scan history for committed secrets/addresses | M | todo | `gitleaks`/`git log -S` clean or documented |
| H-09 | Add `.editorconfig` | T | todo | Consistent LF/indent |
| H-10 | Add `CODE_OF_CONDUCT.md` (Contributor Covenant) | T | todo | Standard CoC present |

## Rebrand Mergepay → SyncPay (15)

| ID | Task | Cx | Status | Acceptance |
|---|---|---|---|---|
| R-01 | Case-aware rebrand across prose/code | H | ✅ | `rg -i mergepay` clean (except audit docs) |
| R-02 | Rename `what-is-mergepay.md` → `what-is-syncpay.md` | T | ✅ | Link updated in SUMMARY/README |
| R-03 | Rename `e2e/fixtures/mergepay.ts` → `syncpay.ts` | T | ✅ | Import updated |
| R-04 | Rename memo identifiers (`SYNCPAY_MEMO_REGEX`, …) | M | ✅ | Typecheck passes; `MP:` value unchanged |
| R-05 | Rename package to `syncpay-web` + lockfiles | T | ✅ | `npm ci` works |
| R-06 | Update layout metadata title/openGraph | T | ✅ | "SyncPay — …" |
| R-07 | Storage key `mergepay.pendingInvite` → `syncpay.*` | T | ✅ | Join/login tests pass |
| R-08 | Log prefix `[mergepay]` → `[syncpay]` | T | ✅ | Error-boundary tests pass |
| R-09 | Add external rename checklist | T | ✅ | `docs/REBRAND.md` |
| R-10 | Rename GitHub org/repos (external) | M | todo | `gh repo rename`; redirects verified |
| R-11 | Move domain to `syncpay.*`, keep redirects | M | todo | Old URLs 301 → new |
| R-12 | Re-claim project on Drips after rename | T | todo | Claim succeeds with FUNDING.json |
| R-13 | Coordinate `MP:` memo prefix with API | H | todo | Backend accepts both if changed |
| R-14 | Grep guard in CI for stale brand strings | M | todo | CI fails on `mergepay` in `src/` |
| R-15 | Update release `v0.1.0` artifacts/links | T | todo | Release assets point at new repo |

## Funding / Drips (8)

| ID | Task | Cx | Status | Acceptance |
|---|---|---|---|---|
| F-01 | Add root `FUNDING.json` (ownedBy address) | T | ✅ | Valid JSON, address matches wallet |
| F-02 | Add `.github/FUNDING.yml` | T | ✅ | Drips links visible |
| F-03 | README "Support this project" section | T | ✅ | Grant intent + links |
| F-04 | `docs/FUNDING.md` | T | ✅ | Scope/roadmap/maintainer duties |
| F-05 | `DRIPS_WAVE.md` maintainer runbook | T | ✅ | Claim → issues → KYC steps |
| F-06 | Add grant note to CONTRIBUTING | T | ✅ | Visible to contributors |
| F-07 | Verify address matches claim wallet | M | todo | Drips claim succeeds |
| F-08 | Add per-repo/per-org point-budget notes | T | todo | Documented caps |

## API / BFF integration (20)

| ID | Task | Cx | Status | Acceptance |
|---|---|---|---|---|
| A-01 | Catch-all BFF proxy route | H | ✅ | All `/api/*` resolve |
| A-02 | Unit tests for proxy (forward/204/502) | M | ✅ | Green |
| A-03 | Document BFF architecture in developer guide | T | todo | Diagram + behavior |
| A-04 | Stream large/upload bodies instead of buffering | M | todo | Receipt upload works for >5MB |
| A-05 | Forward trace/request-id headers | T | todo | `x-request-id` echoed |
| A-06 | Map upstream 401 to session-expiry uniformly | M | todo | One handler |
| A-07 | Rate-limit the proxy per IP | H | todo | 429 on abuse |
| A-08 | Validate proxied response schemas server-side | M | todo | Bad payloads rejected |
| A-09 | Add proxy integration test against real API | H | todo | Runs in CI with docker |
| A-10 | Timeout + retry policy for proxy | M | todo | 504 on slow upstream |
| A-11 | CORS/Origin checks on proxy | M | todo | Reject foreign origins |
| A-12 | Auth: unify `/api/auth/login` vs challenge/verify | M | todo | One code path |
| A-13 | Preserve `Idempotency-Key` on retries | T | todo | No duplicate expense |
| A-14 | Cache-control policy for GET passthrough | M | todo | No stale balances |
| A-15 | Health route aggregates real deps | T | todo | Reports api/stellars |
| A-16 | Error shape normalization (flat vs nested) | M | todo | Single `{error,code}` |
| A-17 | Handle 204/HEAD consistently | T | todo | No JSON parse crash |
| A-18 | Add `/api/ready` readiness probe | T | todo | 200 only when API up |
| A-19 | Log upstream failures centrally | M | todo | Structured, no secrets |
| A-20 | Contract tests mirror `syncpay-api` Zod | H | todo | Drift caught in CI |

## Features (35)

| ID | Task | Cx | Status | Acceptance |
|---|---|---|---|---|
| FE-01 | Global "new expense" flow (pick group → dialog) | H | todo | Works from palette + dashboard |
| FE-02 | Offline queue replay for expense creation | H | todo | Replays on reconnect |
| FE-03 | Split by shares (weighted) UI | M | todo | Sums to 100% |
| FE-04 | Split by percentage UI | M | todo | Rounds correctly |
| FE-05 | Multi-currency expense with live rate | H | todo | Rate + lock timestamp shown |
| FE-06 | Recurring expense scheduler cron sync | H | todo | Backend schedule respected |
| FE-07 | Group templates (trip/roommates/team) | M | todo | Prefills categories |
| FE-08 | Receipt OCR → amount/title prefill | H | todo | User confirms parsed values |
| FE-09 | Bulk settle with one signature | H | todo | N payments, one confirm |
| FE-10 | Settlement receipt (shareable link) | M | todo | Public read-only page |
| FE-11 | Group activity feed infinite scroll | M | todo | Cursor paginated |
| FE-12 | Expense comments/notes | M | todo | Persisted and rendered safely |
| FE-13 | Attach multiple receipts per expense | M | todo | Upload/list/delete |
| FE-14 | CSV import of expenses | H | todo | Column mapping + validation |
| FE-15 | PDF group statement export | H | todo | Matches CSV totals |
| FE-16 | Treasury multisig threshold editor | H | todo | Validated thresholds |
| FE-17 | Treasury withdrawal approvals inbox | H | todo | Signers can approve/reject |
| FE-18 | SEP-24 anchor session resume | M | todo | Reopens in-progress session |
| FE-19 | Anchor fee comparison before deposit | M | todo | Sorted by total cost |
| FE-20 | Trustline assistant for non-XLM assets | M | todo | One-click add trustline |
| FE-21 | Wallet network switch guidance | M | todo | Clear testnet/mainnet copy |
| FE-22 | Transaction memo QR handoff | M | todo | QR opens wallet |
| FE-23 | Deep link to a specific expense | M | todo | `/e/:id` resolves |
| FE-24 | Group invite expiry + usage limits UI | M | todo | Enforced server-side |
| FE-25 | Member role management UI | M | todo | Admin-only mutations |
| FE-26 | Archive/unarchive groups | T | todo | Hidden from active list |
| FE-27 | Notifications preferences persistence | M | todo | Stored per user |
| FE-28 | Email/push notification stubs wired | H | todo | Preferences honored |
| FE-29 | Dark/light theme with system sync | M | todo | No flash on load |
| FE-30 | Command palette action search | M | todo | Real actions, no placeholders |
| FE-31 | Keyboard shortcuts help sheet | T | todo | Discoverable |
| FE-32 | Dashboard spending chart | M | todo | Correct aggregates |
| FE-33 | Group budget alerts | M | todo | Threshold notification |
| FE-34 | Export history as JSON | T | todo | Valid JSON |
| FE-35 | Public project status page | M | todo | Uptime from /api/ready |

## Bug fixes (25)

| ID | Task | Cx | Status | Acceptance |
|---|---|---|---|---|
| B-01 | Stabilise command-palette focus flake | M | ✅ | Full suite deterministic |
| B-02 | Fix 2 `exhaustive-deps` warnings | M | todo | Lint clean |
| B-03 | Handle upstream 401 in `listExpensesPage` | M | todo | Session cleared |
| B-04 | Guard negative/zero amounts everywhere | M | todo | Single validator |
| B-05 | Correct rounding on split remainders | M | todo | Sum preserved |
| B-06 | Fix memo length at 28 bytes | M | todo | No truncated memo |
| B-07 | Wallet-disconnect during signing | M | todo | Graceful recovery |
| B-08 | Stellar network mismatch detection | M | todo | Blocks wrong-network sign |
| B-09 | Trustline-missing settlement error | M | todo | Actionable message |
| B-10 | Duplicate optimistic expense on retry | M | todo | Idempotent |
| B-11 | Session restore redirect loop | H | todo | No loop (regression test) |
| B-12 | Pagination cursor double-fetch | M | todo | No overlap |
| B-13 | Empty-state flash while loading | T | todo | Skeletons only |
| B-14 | Timezone display in history | M | todo | Local time consistent |
| B-15 | Currency rounding display drift | M | todo | Matches stored stroops |
| B-16 | Anchor iframe blocked fallback | M | todo | Popup fallback works |
| B-17 | Popup-blocked anchor message | T | todo | Clear guidance |
| B-18 | QR code for invalid address | T | todo | Validation error |
| B-19 | Copy-to-clipboard on insecure context | T | todo | Fallback path |
| B-20 | Mobile drawer focus escape | M | todo | Focus trapped |
| B-21 | Dialog Escape vs nested dialog | M | todo | Closes topmost only |
| B-22 | Stale balance after settle | M | todo | Refetch on terminal |
| B-23 | Offline banner false positive | M | todo | Uses real connectivity |
| B-24 | Error boundary loses route context | M | todo | Recovery link works |
| B-25 | `date-fns` locale mismatch | T | todo | Consistent formatting |

## Accessibility (15)

| ID | Task | Cx | Status | Acceptance |
|---|---|---|---|---|
| A11Y-01 | Focus trap for all dialogs/drawers | M | todo | Tab cycles inside |
| A11Y-02 | Restore focus on close | M | todo | Returns to trigger |
| A11Y-03 | Labels on every input | T | todo | axe clean |
| A11Y-04 | `aria-live` for toasts/status | T | todo | Announced |
| A11Y-05 | Icon buttons have names | T | todo | `aria-label` |
| A11Y-06 | Colour contrast audit | M | todo | WCAG AA |
| A11Y-07 | Keyboard nav for group lists | M | todo | Arrow/Enter |
| A11Y-08 | Reduced-motion support | T | todo | Honors preference |
| A11Y-09 | Skip-to-content link | T | todo | Visible on focus |
| A11Y-10 | Table semantics for history | M | todo | Proper roles |
| A11Y-11 | Error messages linked to fields | M | todo | `aria-describedby` |
| A11Y-12 | Mobile drawer landmarks | T | todo | Nav/main roles |
| A11Y-13 | Progress bars announce value | T | todo | `aria-valuenow` |
| A11Y-14 | QR modal text alternative | T | todo | Copyable address |
| A11Y-15 | Automated axe test in CI | M | todo | Fails on violations |

## Security (12)

| ID | Task | Cx | Status | Acceptance |
|---|---|---|---|---|
| S-01 | Security headers (nosniff/HSTS/etc.) | M | ✅ | Present on responses |
| S-02 | JWT stays in-memory only | M | todo | Audit test asserts |
| S-03 | Strict CSP (report-only first) | H | todo | No unsafe-eval |
| S-04 | Rate limit BFF proxy | H | todo | 429 on abuse |
| S-05 | Invite-code enumeration protection | M | todo | Rate limited + audited |
| S-06 | Open-redirect check on join return | M | todo | Only relative paths |
| S-07 | Sanitise user text rendering | M | todo | No `dangerouslySetInnerHTML` |
| S-08 | Verify displayed vs signed XDR | H | todo | Mismatch blocked |
| S-09 | Lock down anchor iframe sandbox | M | todo | Minimal permissions |
| S-10 | Dependency audit in CI | M | todo | High/critical fail |
| S-11 | Secret scanning in CI | M | todo | gitleaks |
| S-12 | Security advisory templates | T | todo | Private reporting |

## Tests (25)

| ID | Task | Cx | Status | Acceptance |
|---|---|---|---|---|
| T-01 | Real-backend E2E smoke (login→settle) | H | todo | Passes in CI |
| T-02 | Relabel mocked specs as integration | T | ✅ | Documented |
| T-03 | Coverage threshold in CI | M | todo | Fails under floor |
| T-04 | Unit tests for BFF proxy edge cases | M | ✅ | Green |
| T-05 | Settlement confirm test matrix | H | todo | Error codes covered |
| T-06 | Treasury withdrawal math | H | todo | Fee/reserve covered |
| T-07 | Memo verification tests | M | todo | Prefix/code/hash |
| T-08 | Session expiry flow tests | M | todo | 401 → logout |
| T-09 | Optimistic rollback tests | M | todo | Failed submit reverts |
| T-10 | Currency conversion property tests | M | todo | Round-trip stable |
| T-11 | Split remainder property tests | M | todo | Sum invariant |
| T-12 | Wallet connection error tests | M | todo | All error codes |
| T-13 | Anchor session state machine tests | H | todo | All transitions |
| T-14 | Focus-trap component tests | M | todo | Tab/Shift+Tab |
| T-15 | Error boundary recovery tests | M | todo | Resets |
| T-16 | CSV/JSON export tests | M | todo | Round-trip |
| T-17 | Rate-limiter tests | M | todo | Windowed |
| T-18 | Offline queue replay tests | M | todo | Idempotent |
| T-19 | Pagination invariant tests | M | todo | No duplicates |
| T-20 | a11y axe smoke tests | M | todo | CI gate |
| T-21 | Dead-code/dedupe test cleanup | M | todo | No duplicate basenames |
| T-22 | Contract tests vs API Zod | H | todo | Drift fails |
| T-23 | Snapshot tests for critical UI | M | todo | Reviewable |
| T-24 | Fuzz amount/memo inputs | M | todo | No crashes |
| T-25 | Load smoke (10k expenses) | H | todo | Renders within budget |

## Performance (10)

| ID | Task | Cx | Status | Acceptance |
|---|---|---|---|---|
| P-01 | Route-level code splitting audit | M | todo | Budget met |
| P-02 | Lazy-load heavy modals | M | todo | Smaller initial JS |
| P-03 | Memoise history filters | M | todo | No re-render storms |
| P-04 | Virtualise long lists | H | todo | Smooth 10k rows |
| P-05 | Image/lottie optimisation | M | todo | No layout shift |
| P-06 | Debounce search inputs | T | todo | Fewer requests |
| P-07 | Prefetch on hover/intent | M | todo | Faster nav |
| P-08 | Reduce react-query refetches | M | todo | Stable queries |
| P-09 | Bundle analyzer in CI | M | todo | Report artifact |
| P-10 | Remove unused deps | T | todo | `doctrine` etc. pruned |

## Refactors / dedupe (10)

| ID | Task | Cx | Status | Acceptance |
|---|---|---|---|---|
| RF-01 | Collapse 3 Sep24Modal variants | H | todo | One component |
| RF-02 | Unify settlement modals | H | todo | One canonical UI |
| RF-03 | Single memo module | M | todo | No duplicated logic |
| RF-04 | Centralise error toasts | M | todo | One handler |
| RF-05 | Extract wallet state machine | H | todo | Testable |
| RF-06 | Remove dead exports | M | todo | `knip` clean |
| RF-07 | Consolidate `ui/` naming (case) | M | todo | Consistent imports |
| RF-08 | Replace `any` with types (30 sites) | H | todo | No `any` |
| RF-09 | Remove redundant `eslint-disable`s | M | todo | Justified only |
| RF-10 | Split `api.ts` by domain | M | todo | Smaller modules |

## Docs (10)

| ID | Task | Cx | Status | Acceptance |
|---|---|---|---|---|
| D-01 | Rebrand docs to SyncPay | H | ✅ | No stale brand |
| D-02 | Add BFF architecture doc | T | todo | Diagram + flow |
| D-03 | Add self-host guide (Vercel/Neon/Render) | M | todo | Reproducible |
| D-04 | Screenshot/GIF tour in README | M | todo | Current UI |
| D-05 | Document memo protocol (`MP:`) | M | todo | On-chain rationale |
| D-06 | Troubleshooting guide | M | todo | Common errors |
| D-07 | Contributor "first PR" walkthrough | T | todo | End-to-end |
| D-08 | API contract examples refreshed | M | todo | Matches code |
| D-09 | Security model doc | M | todo | Threat model |
| D-10 | Changelog discipline (auto) | T | todo | Release script |

## DX / CI / tooling (10)

| ID | Task | Cx | Status | Acceptance |
|---|---|---|---|---|
| DX-01 | Branch protection requires CI | M | todo | Enforced |
| DX-02 | PR template checklist refresh | T | todo | Accurate |
| DX-03 | Pre-commit hooks (lint/format) | M | todo | Husky/lint-staged |
| DX-04 | Prettier config | T | todo | Consistent format |
| DX-05 | `knip`/unused-dep check | M | todo | CI clean |
| DX-06 | Self-host fonts for offline build | M | todo | `next build` offline |
| DX-07 | Playwright CI sharding | M | todo | Faster e2e |
| DX-08 | Dependabot config | T | todo | Grouped updates |
| DX-09 | Issue forms (bug/feature) | M | todo | Structured intake |
| DX-10 | Release GitHub Action | M | todo | Tag → release |

---

**Totals:** 10+15+8+20+35+25+15+12+25+10+10+10+10 = **205 items**.
Completed in this pass: H-01…H-07, R-01…R-09, F-01…F-06, A-01/A-02, B-01, T-02, T-04, D-01, S-01.
