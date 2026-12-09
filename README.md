<div align="center">

# SyncPay — Web

**Split expenses on Stellar, settle instantly, track everything transparently.**

SyncPay is a Stellar-native group settlement app that turns shared spending into
transparent, auditable, low-fee on-chain payments for friends, roommates, trips,
and small communities.

[Web repo](https://github.com/Olumide-01/syncpay-web) ·
[API repo](https://github.com/mergepay/mergepay-api)

![CI](https://github.com/Olumide-01/syncpay-web/actions/workflows/ci.yml/badge.svg)
![License](https://img.shields.io/badge/license-MIT-green)
[![Drips Wave](https://img.shields.io/badge/applying-Drips%20Wave-blue)](https://www.drips.network/wave)
![Vercel](https://img.shields.io/badge/deployed-vercel-black)

</div>

---

This is the **frontend** — a Next.js 14 app with a bold neobrutalist design system.
It handles wallet login (SEP-10 via Freighter), group & expense management, on-chain
settlement, treasury mode, anchor on/off-ramp, and transparent history. All business
logic and Stellar submission live in the [API repo](https://github.com/mergepay/mergepay-api).

> **Built on Stellar.** Login is SEP-10 wallet auth, settlements are real on-chain
> Stellar payments (with a `MP:<code>` memo per expense), balances clear in XLM or
> USDC over trustlines, and fiat on/off-ramp uses SEP-24 anchors. Keys never leave the
> user's wallet.

## Support this project

SyncPay is an independent, open-source public good and is **applying to the
[Drips / Stellar Wave](https://www.drips.network/wave) grant program.**

- Grant funds go to maintenance, security review, tests, accessibility, and docs.
- Project ownership is verifiable on-chain via [`FUNDING.json`](FUNDING.json).
- How funding is used and the roadmap: [`docs/FUNDING.md`](docs/FUNDING.md).
- Maintainers: see the [Drips Wave runbook](DRIPS_WAVE.md).

## Why Stellar

SyncPay uses Stellar for exactly what it is best at — moving value cheaply, quickly,
and verifiably:

- **SEP-10** wallet authentication — your public key is your identity.
- **Payments & path payments** settle instantly.

## Running E2E Tests Locally

To run the end-to-end test suite using Playwright:

1. Install Playwright browsers (first-time setup):
   ```bash
   npx playwright install
   ```
2. Run the E2E test command:
   ```bash
   npm run test:e2e
   ```
