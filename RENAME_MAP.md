# Rename Map — Mergepay → SyncPay

Produced during Phase 0 (inventory). Read-only audit of every occurrence of the
product name before the rebrand. Use this as the source of truth for Phase 2.

## Summary

| Metric | Value |
|---|---|
| Tracked files containing the name (case-insensitive) | 152 |
| Total occurrences | ~595 |
| Tracked **paths** containing the name | 2 (`docs/introduction/what-is-mergepay.md`, `e2e/fixtures/mergepay.ts`) |
| Package name | `mergepay-web` (in `package.json`, `package-lock.json`, `pnpm-lock.yaml` comment header) |
| Protocol constant | `SETTLEMENT_MEMO_PREFIX = "MP:"` (value must NOT change) |
| Storage keys | `mergepay.pendingInvite` (sessionStorage) |
| Log prefix | `[mergepay]` (console error/warn) |
| Branded domains in code/tests | `mergepay.app`, `mergepay.io`, `mergepay.vercel.app`, `mergepay-web.vercel.app` |

## Case variants found

- `Mergepay` (title case) — docs, UI copy, comments, error messages
- `mergepay` (lowercase) — identifiers, package, URLs, storage keys, log prefix
- `MERGEPAY` (uppercase) — exported constants (`MERGEPAY_MEMO_REGEX`)
- `MergePay` / `merge-pay` / `merge_pay` — not found (still include in matcher for safety)

## Classification

### REBRAND (safe automated text change)
- All prose in `README.md`, `docs/**`, `SECURITY.md`, `CONTRIBUTING.md`.
- All UI copy in `src/**` and `e2e/**`.
- Exported identifiers (consistent rename so tests keep compiling):
  - `MERGEPAY_MEMO_REGEX` → `SYNCPAY_MEMO_REGEX`
  - `validateMergepayMemo` → `validateSyncPayMemo`
  - `isValidMergepayMemo` → `isValidSyncPayMemo`
  - `buildMergepayMemo` → `buildSyncPayMemo`
  - `mergepayMemoSchema` → `syncpayMemoSchema`
  - `mergepaySettlementMemoSchema` → `syncpaySettlementMemoSchema`
- Log prefix: `[mergepay]` → `[syncpay]` (update the 3 test assertions too).
- Storage key: `mergepay.pendingInvite` → `syncpay.pendingInvite` (update both writers/readers + tests).
- Package name: `mergepay-web` → `syncpay-web`.
- Metadata `title`/`openGraph` in `src/app/layout.tsx`.
- Anonymised test fixtures `mergepay.app` / `mergepay.io` → `syncpay.app` / `syncpay.io`.

### EXTERNAL (do NOT just text-replace — requires coordinated rename)
These currently point at real GitHub/deploy targets. Text replacement is done in
Phase 2 per maintainer instruction, but the actual systems must be renamed too or
links break:

- `github.com/mergepay/mergepay-web` → `github.com/syncpay/syncpay-web`
- `github.com/mergepay/mergepay-api` → `github.com/syncpay/syncpay-api`
- `github.com/mergepay/mergepay-web/...` badge + advisory URLs
- `mergepay.vercel.app` / `mergepay-web.vercel.app`

> Required external actions (maintainer-only, see `docs/REBRAND.md`):
> `gh repo rename` for both repos, rename/verify the org, add the new domain and
> keep redirects from the old one, re-issue the `v0.1.0` release download links.

### PROTOCOL (must stay backward compatible)
- `SETTLEMENT_MEMO_PREFIX = "MP:"` — this is written into **on-chain** Stellar
  memos and matched by the backend (`mergepay-api`). Do **not** change the value
  in this PR. Rename only the human-readable "Mergepay memo" wording.
- SEP-10 home domain derived from `API_PUBLIC_URL` — changes only when the API
  is redeployed on the new domain.

### KEEP
- Lockfile integrity hashes, dependency names, and any unrelated substring.

## File renames

| From | To |
|---|---|
| `docs/introduction/what-is-mergepay.md` | `docs/introduction/what-is-syncpay.md` |
| `e2e/fixtures/mergepay.ts` | `e2e/fixtures/syncpay.ts` |

Update references:
- `docs/README.md` and `docs/SUMMARY.md` link to `introduction/what-is-mergepay.md`
- `e2e/groups-navigation.spec.ts` imports `./fixtures/mergepay`

## Verification after rename

```bash
rg -i "mergepay|merge-pay|merge_pay" --hidden -g '!node_modules' -g '!.git' -g '!*.lock'
npm run lint && npm run typecheck && npm test
npm run build   # needs network for next/font/google; see INTEGRATION_GAP.md
```

Expected: zero matches outside this historical `RENAME_MAP.md`, `docs/REBRAND.md`,
and the locked `MP:` protocol constant.
