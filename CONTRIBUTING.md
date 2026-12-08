# Contributing to SyncPay

Thanks for helping build an open-source, Stellar-native public good!

SyncPay is **applying to the [Drips / Stellar Wave](https://www.drips.network/wave)
grant program**, so many issues are labelled with a complexity and may be rewarded
during a Wave. See [`DRIPS_WAVE.md`](DRIPS_WAVE.md) and [`docs/FUNDING.md`](docs/FUNDING.md).

## Coding standards

- TypeScript everywhere, `strict` mode. No `any` without a clear reason.
- The API contract lives in [src/lib/types.ts](src/lib/types.ts) — keep it in sync with `syncpay-api`.
- Components follow the neobrutalist design system in [src/components/ui/](src/components/ui/). Reuse primitives (`Button`, `Card`, `Dialog`, `Badge`) rather than restyling.
- Keep the UI mobile-first and accessible (labels on inputs, `aria-*` on interactive icons, keyboard-closable dialogs).
- Never handle or store private keys. Build transactions on the API; sign in the wallet.

## Branching model

- `main` is always deployable.
- Branch from `main`: `feat/<short-name>`, `fix/<short-name>`, or `docs/<short-name>`.
- Open a PR into `main`.

## Issue labels

- `bug` — something is broken
- `feature` — new capability
- `stellar` — touches on-chain / SEP flows
- `design` — UI / UX
- `good first issue` — friendly entry point
- `docs` — documentation

## Working an issue

Claim the issue publicly before starting, keep all discussion on the issue/PR
thread, and link your PR to the issue (`Closes #NN`).

## PR checklist

- [ ] Linked to an issue (`Closes #NN`)
- [ ] `npm run typecheck` passes
- [ ] `npm run lint` passes
- [ ] `npm run build` succeeds
- [ ] UI verified on mobile widths
- [ ] No secrets committed; `.env.local` stays local
- [ ] Contract changes mirrored in `syncpay-api`

## Commit messages

Conventional-ish prefixes: `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`.
