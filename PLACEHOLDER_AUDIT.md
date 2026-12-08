# Placeholder & Legitimacy Audit (Phase 0)

Read-only inventory of placeholder, stub, reward-farming, and low-quality signals.
Severity: **blocker** = must fix before applying to Drips; **major** = fix soon;
**minor** = cosmetic/nice-to-have.

## 1. Reward-farming / internal artifacts (BLOCKER — never ship public)

| File | Why |
|---|---|
| `user_task.md` | Personal "funding program" walkthrough; contains payout wallet `0x3974…2B30` outside `FUNDING.json`. |
| `03-hygiene-web/SYSTEM_PROMPT.md` | Internal AI agent prompt to set branch protection, fabricate a release, scrub branding. |
| `.github/help-wanted-lane-stake.md` | "stake only until a real fix lands; do not merge stake-only as complete." |
| Git history | `chore: remove Drips/Wave branding…`, `docs: make repo Drips-Wave claimable` — reads as reward farming. |

Action: delete files (Phase 1). History scrubbing is a maintainer decision (see
`docs/REBRAND.md`), never do it silently on a shared branch.

## 2. Committed placeholder / disabled behavior

| Location | Finding | Severity |
|---|---|---|
| `e2e/fixtures/mergepay.ts:157` | `return json(route, 404, { error: "not_intercepted" })` — mocked API boundary | major (document) |
| `e2e/group-smoke.spec.ts:340`, `e2e/groups.spec.ts:311` | same `not_intercepted` mock boundary | major (document) |
| `src/components/CommandPalette.tsx:105,129,150` | `toast.info("New expense coming soon")` — unimplemented command action | major |
| `docs/.../environment-variables.md:18,26` | `change-me-in-production`, `change-me` are example defaults (acceptable, but clarify) | minor |
| `src/components/**` `placeholder="…"` | These are legitimate HTML input placeholders, **not** code stubs | keep |

There are **0** `TODO`/`FIXME`/`HACK`/`XXX` markers in `src/` and **0** disabled
tests (`.skip`, `.todo`, `xit`). Good baseline.

## 3. Type-safety / lint suppressions

| Pattern | Count | Notes |
|---|---|---|
| `: any` / `as any` / `<any>` | 30 | Review each; replace with real types where feasible. |
| `eslint-disable` | 12 | Must each carry a justification comment; ideally remove. |

## 4. Duplicate / overlapping implementations (major)

| Area | Files | Issue |
|---|---|---|
| SEP-24 modal | `src/components/anchor/Sep24Modal.tsx` (505 LOC), `src/components/anchors/Sep24Modal.tsx` (455 LOC) | Two independent implementations of the same flow. |
| Settlement modal | `src/components/SettlementModal.tsx` (re-export shell), `src/components/settlements/SettlementModal.tsx` (661 LOC), `src/components/settle/settle-dialog.tsx` (579 LOC) | Overlapping settlement UIs. |
| Duplicate test basenames | `dialog.vitest.test.tsx`, `page.vitest.test.tsx`, `route.vitest.test.ts`, `Sep24Modal.vitest.test.tsx`, `useExpenseMutations.vitest.test.tsx`, `WalletErrorBoundary.vitest.test.tsx` | Multiple files sharing a basename across dirs. |

Action: pick one canonical implementation, wrap/alias the rest, remove dead code
and its duplicate tests (Phase 4, needs careful import tracing).

## 5. Build-time network dependency (minor/major)

`src/app/layout.tsx` imports `next/font/google` (`Archivo_Black`, `Space_Grotesk`,
`IBM_Plex_Mono`). `next build` fetches Google Fonts at build time and **fails
offline / in restricted CI**. CI with internet passes; a self-hosted/air-gapped
build does not. Fix by self-hosting the fonts with `next/font/local`.

## 6. Documented-but-wrong details (minor)

- `SECURITY.md` has `# Security Policy` twice (lines 1–2).
- `.env.example` typo "recoomendattion" and inconsistent mainnet/testnet comment.
- `CONTRIBUTING.md` has a duplicated commented-out "Commit messages" block.

## 7. Test suite health (positive baseline)

- `vitest run`: 181 files, 1869 passed (+4 expected fail).
- `tsx --test src/lib/__tests__/*.test.ts`: 1645 passed.
- `npm run lint`: passes with 2 `react-hooks/exhaustive-deps` warnings
  (`AnchorFlowModal.tsx:18`, `settlements/SettlementModal.tsx:179`).
- `npm run typecheck`: passes.
