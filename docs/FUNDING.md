# Funding

SyncPay is an independent, open-source public good. We are **applying to the
[Drips / Stellar Wave](https://www.drips.network/wave) grant program** to fund
ongoing maintenance, security review, and contributor rewards.

## On-chain ownership

Project ownership is verifiable on-chain. [`FUNDING.json`](../FUNDING.json) at the
repository root declares the Ethereum address that owns this project on Drips.
During the claim flow, Drips computes a proof of this file and checks that the
wallet connecting to the Drips app controls the same address.

> The address in `FUNDING.json` is intentionally public. No other file in this
> repository contains a payout address.

## What the grant funds

- **Maintenance** — triage, reviews, and keeping the CI green.
- **Security** — review of wallet-signing, settlement, and SEP-24 flows.
- **Tests** — real end-to-end coverage against a running backend, not just mocks.
- **Accessibility & polish** — keyboard navigation, focus management, mobile UX.
- **Documentation** — keeping the developer and protocol docs in sync.

## Roadmap tiers

| Tier | Focus | Example deliverables |
|---|---|---|
| Foundation | Correctness & trust | BFF API proxy routes, real E2E smoke path, self-hosted fonts |
| Hardening | Safety | Security headers, session handling, settlement retries, memo verification |
| Quality | UX & a11y | Focus traps, keyboard shortcuts, empty/error states |
| Growth | Ecosystem | SEP-24 anchor polish, treasury safeguards, CSV/statement exports |

## Maintainer responsibilities (Wave)

- Review and merge contributor PRs promptly during an active Wave.
- Keep issues scoped, labelled (`complexity: trivial|medium|high`), and testable.
- Mark issues resolved in the Drips dashboard after merge.
- Maintain branch protection and a green CI on `main`.

See [`DRIPS_WAVE.md`](../DRIPS_WAVE.md) for the maintainer runbook.
