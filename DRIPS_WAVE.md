# Drips Wave — Maintainer Runbook

SyncPay participates in the [Drips / Stellar Wave](https://www.drips.network/wave)
program. This is the maintainer checklist for applying the repo and running a
Wave cleanly.

## 1. Prerequisites

- [ ] Repository is **public**.
- [ ] `FUNDING.json` at the repo root on the default branch, with the maintainer's
      Ethereum address matching the wallet used to claim on Drips.
- [ ] Branch protection on `main` requires the CI check and a review.
- [ ] `complexity: trivial`, `complexity: medium`, `complexity: high` labels exist
      (see `.github/labels.yml`).

## 2. Claim the project on Drips

1. Open the Drips app and connect the wallet that controls the address in
   `FUNDING.json` (e.g. MetaMask on Ethereum mainnet).
2. Projects → **Claim project** → paste the repository URL.
3. Drips verifies `FUNDING.json` on-chain; confirm the address matches.
4. Install the **Drips Wave GitHub App** on the org with access to this repo
   (issues, labels, pull requests).

## 3. Scoping issues for a Wave

- Add issues to the Stellar Wave program, either from the Maintainer dashboard or
  by applying the Wave label on GitHub (only works after the repo is approved).
- Assign a complexity to every issue:
  - `complexity: trivial` — 100 points base (typos, small fixes, copy).
  - `complexity: medium` — 150 points (standard features, involved bugs).
  - `complexity: high` — 200 points (complex features, refactors, integrations).
- Every issue must include: context/why, files in scope, acceptance criteria, and
  explicit out-of-scope notes. No vague or duplicated tickets.

## 4. During the Wave

- Review applications quickly and assign contributors so they have time to ship.
- Review PRs promptly; leave actionable feedback.
- On merge, mark the issue **Resolved** in Drips so points are awarded.
- Unresolved issues roll over to the next Wave automatically.

## 5. Eligibility notes

- Wave 5+ requires **KYC completed upfront** before applying to issues (this is on
  the contributor side).
- Maintainer and contributor reviews happen after the Wave; be timely and honest.

## 6. Do not

- Do not fabricate commits, empty PRs, or duplicate issues to inflate activity.
- Do not commit internal prompts, payout addresses (outside `FUNDING.json`), or
  "stake-only" placeholder files.
- Do not accept stake-only PRs as complete work.
