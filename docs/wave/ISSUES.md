# Wave issue queue (drafts)

Use these drafts to build a **balanced, genuine** Wave queue. Do not mass-create
near-identical tickets: create them from the Maintainer dashboard or with the
`Stellar Wave` label only after the repo is approved, and give each a complexity.

Complexity → points: `complexity: trivial` = 100, `complexity: medium` = 150,
`complexity: high` = 200.

## Housekeeping for the maintainer

1. Close/archive the vague, duplicated, all-`medium` issues from the old queue.
2. Keep a rough mix: ~25% trivial, ~55% medium, ~20% high.
3. Ensure each issue has context, files, acceptance criteria, and out-of-scope.
4. Reserve a subset as `good first issue`.
5. Mark issues **Resolved** in Drips after merge; unresolved ones roll over.

---

## Draft 1 — Real-backend E2E smoke path
**Labels:** `enhancement`, `testing`, `complexity: high`
**Context:** Playwright specs intercept all `/api/**`; none verifies the real stack.
**Scope:** `e2e/real-smoke.spec.ts`, a docker/CI service for `syncpay-api`, reuse the
wallet mock only for the extension.
**Acceptance:**
- [ ] Test boots the API + web, logs in via mocked Freighter signing, creates a group, adds an expense, settles.
- [ ] Runs in CI behind an env flag and is not flaky.
- [ ] Documented in `e2e/README.md`.
**Out of scope:** mainnet; real anchor onboarding.

## Draft 2 — Self-host fonts for offline builds
**Labels:** `bug`, `frontend`, `complexity: medium`
**Context:** `next/font/google` fetches at build time; offline build fails.
**Scope:** `src/app/layout.tsx`, `src/app/globals.css`, `tailwind.config.ts`.
**Acceptance:**
- [ ] `next build` succeeds with no network.
- [ ] Typography unchanged (Archivo Black / Space Grotesk / IBM Plex Mono).
- [ ] Fonts committed with OFL license note.
**Out of scope:** design changes.

## Draft 3 — Collapse the Sep24Modal variants
**Labels:** `refactor`, `stellar`, `complexity: high`
**Context:** `src/components/anchor/Sep24Modal.tsx` and `src/components/anchors/Sep24Modal.tsx` both implement SEP-24.
**Scope:** unify into one canonical component; keep a thin compatibility export if needed.
**Acceptance:**
- [ ] One implementation; all imports updated.
- [ ] Existing anchor tests pass; duplicate tests removed.
- [ ] No behavioural regression in deposit/withdraw/iframe/popup.
**Out of scope:** new anchor features.

## Draft 4 — Replace `as any` with real types (30 sites)
**Labels:** `refactor`, `complexity: high`
**Context:** 30 `any`/`as any` weaken the strict TS guarantee.
**Scope:** `src/lib/**`, `src/components/**`.
**Acceptance:**
- [ ] `rg -n ": any\b|as any\b|<any>" src` returns 0.
- [ ] Typecheck/lint/tests pass.
**Out of scope:** runtime behaviour changes.

## Draft 5 — Focus trap + restoration for all dialogs
**Labels:** `accessibility`, `design`, `good first issue`, `complexity: medium`
**Context:** focus containment is inconsistent across modals/drawers.
**Scope:** shared `useDialogFocus`/`AccessibleDialog`, apply to remaining dialogs.
**Acceptance:**
- [ ] Tab/Shift+Tab cycle inside; Escape closes topmost only.
- [ ] Focus returns to the trigger on close.
- [ ] Keyboard tests cover drawer + receipt preview.
**Out of scope:** visual redesign.

## Draft 6 — Rate-limit the BFF proxy
**Labels:** `security`, `complexity: high`
**Context:** the new catch-all proxy (`src/app/api/[...path]/route.ts`) has no limits.
**Scope:** reuse `src/lib/rateLimiter.ts`, key by IP + token.
**Acceptance:**
- [ ] 429 with canonical error body on abuse.
- [ ] Limits configurable via env.
- [ ] Tests cover window reset.
**Out of scope:** distributed rate limiting.

## Draft 7 — Real-backend settlement tests
**Labels:** `stellar`, `testing`, `complexity: high`
**Context:** settlement confirm matrix is mostly unit-tested.
**Scope:** `src/lib/submission.ts`, `src/lib/stellar/*`, new integration tests.
**Acceptance:**
- [ ] Covers xdr_mismatch, no_share, already_settled, account_unfunded, wrong network.
- [ ] Asserts displayed amount/dest/memo equal signed XDR.
**Out of scope:** Horizon load testing.

## Draft 8 — Deep link to a specific expense
**Labels:** `feature`, `good first issue`, `complexity: medium`
**Context:** only group/join deep links exist.
**Scope:** `src/lib/deepLink.ts`, an `/e/[id]` route.
**Acceptance:**
- [ ] Valid link opens the expense; invalid resolves to 404.
- [ ] Works when logged in and via login return.
**Out of scope:** public unauthenticated views.

## Draft 9 — Accessibility axe gate in CI
**Labels:** `accessibility`, `testing`, `complexity: medium`
**Context:** a11y is tested piecemeal.
**Scope:** Playwright + `@axe-core/playwright`.
**Acceptance:**
- [ ] Key routes pass axe; CI fails on violations.
- [ ] Baseline documented.
**Out of scope:** full WCAG certification.

## Draft 10 — Bundle budget + analyzer
**Labels:** `performance`, `complexity: medium`
**Context:** no bundle-size guard.
**Scope:** `next.config.mjs`, CI artifact.
**Acceptance:**
- [ ] Analyzer report uploaded per PR.
- [ ] Route budgets enforced.
**Out of scope:** major refactors.

## Draft 11 — Offline expense queue replay
**Labels:** `feature`, `frontend`, `complexity: high`
**Context:** offline store exists but replay is incomplete.
**Scope:** `src/lib/store/offlineStore.ts`, `src/lib/offlineSync.ts`.
**Acceptance:**
- [ ] Queued expenses replay on reconnect, idempotently.
- [ ] UI shows pending → synced/failed.
**Out of scope:** conflict resolution UI.

## Draft 12 — Split remainder property tests
**Labels:** `testing`, `good first issue`, `complexity: medium`
**Context:** rounding must never lose or create stroops.
**Scope:** `src/lib/split.ts` + fast-check.
**Acceptance:**
- [ ] Property: sum of shares == total for random inputs.
- [ ] Edge cases: 0, 1, large, many participants.
**Out of scope:** currency conversion.

## Draft 13 — Remove unused dependencies
**Labels:** `chore`, `good first issue`, `complexity: trivial`
**Context:** `doctrine` and others look unused.
**Scope:** `package.json`, run `knip`.
**Acceptance:**
- [ ] `knip` reports no unused deps.
- [ ] `npm ci && build && test` pass.
**Out of scope:** dependency upgrades.

## Draft 14 — Security model documentation
**Labels:** `docs`, `security`, `complexity: medium`
**Context:** SECURITY.md covers reporting, not the threat model.
**Scope:** `docs/security-model.md`.
**Acceptance:**
- [ ] Documents auth/token handling, XSS surface, signing verification, invite links.
- [ ] Linked from SECURITY.md and docs/SUMMARY.md.
**Out of scope:** audit claims.

---

### Balance check

| Complexity | Drafts | Target share |
|---|---|---|
| trivial | 1 (D13) | ~25% — add more small docs/copy items |
| medium | 7 (D2,5,8,9,10,12,14) | ~55% |
| high | 6 (D1,3,4,6,7,11) | ~20% |

Add 5–10 trivial items (copy fixes, aria labels, typo fixes, missing alt text,
dead-link fixes) before launching the Wave so the mix is attractive to new
contributors.
