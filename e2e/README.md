# End-to-end tests

These Playwright specs run against a local dev/preview server started by
`playwright.config.ts`.

## Important: the API is mocked

Almost every spec intercepts **all** requests to `/api/**` and returns canned
JSON (`e2e/fixtures/syncpay.ts` → `not_intercepted` 404 for anything it does not
know). They are therefore **integration/UI tests with a mocked backend**, not a
true end-to-end test of the deployed system. This is intentional — it keeps the
suite fast and offline — but the distinction matters when you read the results.

What this suite *does* verify:

- Routing and page rendering
- Wallet-connect and session UI states
- Group/expense flows driven by mocked API responses
- Keyboard/accessibility behaviour

What it does **not** verify:

- Real SEP-10 challenge/verify against the API
- Real settlement XDR building/signing/submission
- Real Horizon / anchor behaviour

## Running a true end-to-end smoke test

To exercise the real stack, start `syncpay-api` locally (see
`docs/developer-guide/local-setup.md`) and point the preview at it, then run the
specs against that origin. A dedicated real-backend smoke spec is tracked in the
backlog; until it lands, a manual click-through of login → create group → add
expense → settle is the live check.

## Commands

```bash
npx playwright install        # first time
npm run test:e2e
```
