# Integration Gap Audit (Phase 0)

The frontend calls its own origin under `/api/**` (see `src/lib/api.ts` →
`request()` → `fetch(`/api${path}`)`). Only a subset of those routes actually
exists under `src/app/api/**`. There is no `middleware.ts`, no `vercel.json`, and
no `rewrites` in `next.config.mjs`, so on a plain self-hosted clone the missing
routes 404 — including login.

## Existing Next.js route handlers (4)

```
/api/health            GET
/api/auth/login        POST  (proxies to ${API_URL}/auth/verify)
/api/expenses          GET/POST
/api/invites/redeem    POST  (proxies to ${API_URL}/groups/join)
```

## Routes the client expects (from `src/lib/api.ts`)

| Client call | Path hit | Route exists? |
|---|---|---|
| `authChallenge` | POST `/api/auth/challenge` | **NO** |
| `authVerify` | POST `/api/auth/verify` | **NO** |
| `authRefresh` | POST `/api/auth/refresh` | **NO** |
| `authLogout` | POST `/api/auth/logout` | **NO** |
| `me` / `updateMe` | GET/PATCH `/api/me` | **NO** |
| `createGroup` / `listGroups` | GET/POST `/api/groups` | **NO** |
| `getGroup` / `archiveGroup` | `/api/groups/:id`, `/archive` | **NO** |
| `createInvite` / `joinGroup` / `leaveGroup` | `/api/groups/:id/invite`, `/groups/join`, `/leave` | **NO** |
| `updateMemberRole` / `removeMember` | `/api/groups/:id/members/:memberId` | **NO** |
| `getGroupActivity` | `/api/groups/:id/activity` | **NO** |
| `listExpenses` | `/api/groups/:id/expenses` | **NO** |
| `getExpense` / `updateExpense` / `deleteExpense` | `/api/expenses/:id` | **NO** |
| `settleExpense` / `createSettlement` / `bulkSettle` | `/api/expenses/:id/settle`, `/api/groups/:id/settlements` | **NO** |
| `confirmSettlement` / `getSettlement` | `/api/settlements/:id(/confirm)` | **NO** |
| `getBalances` / `getLedger` | `/api/groups/:id/balances`, `/ledger` | **NO** |
| `enableTreasury` / treasury* / `confirmTreasuryTx` | `/api/groups/:id/treasury/*`, `/api/treasury-transactions/:id/confirm` | **NO** |
| `listAnchors` / `anchorDeposit` / `anchorWithdraw` / `anchorComplete` / `anchorSession(s)` | `/api/anchors/*` | **NO** |
| `history` | `/api/history` | **NO** |
| `uploadReceipt` | `/api/uploads/receipt` | **NO** |
| `getInviteByCode` | `/api/invites/:code` | **NO** (only `/redeem`) |
| `listExpensesPage` | `/api/expenses` | YES |

Result: **~24 of ~25 logical endpoints are unreachable** through the documented
self-host setup. The app can only work if an undocumented reverse proxy maps
`/api/*` to the API host in the hosting layer (Vercel dashboard), which is not in
the repo.

## Recommended fix (Phase 4)

Add a single catch-all BFF proxy `src/app/api/[...path]/route.ts` that forwards
method, query, auth header, and body to `${API_URL}/<path>`. Static routes
(`health`, `expenses`, `auth/login`, `invites/redeem`) keep precedence because
Next matches static segments before the dynamic catch-all. Preserve streaming and
status codes; pass through `Content-Type`; never forward cookies (auth is Bearer).

## E2E honesty

`e2e/fixtures/mergepay.ts` intercepts **all** `/api/**` requests and returns canned
JSON (`not_intercepted` 404 fallback). Those specs are component/integration tests
against a mock, not true end-to-end. They must be relabelled and the mock boundary
documented in `e2e/README.md`; add at least one real smoke path against a running
backend for genuine E2E coverage.
