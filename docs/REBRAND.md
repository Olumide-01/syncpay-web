# Rebrand / external rename checklist

The product was renamed **Mergepay → SyncPay** in the repository. Code, docs, UI
copy, package name, and tests are updated. The following are **external** systems
that must be renamed to match, or links in the repo will point at the old names.

## GitHub

- [x] Web repo renamed: `Olumide-01/mergepay-web` → `Olumide-01/syncpay-web`
      (GitHub keeps redirects for the old URL).
- [x] Local remote updated to the new URL.
- [x] Badges + links in `README.md`, `SECURITY.md`, `docs/**`, and the landing
      page point at the renamed web repo.
- [ ] API repo intentionally stays `mergepay/mergepay-api` (not renamed);
      links point there because that is where the backend actually lives.
- [ ] Optional, needs org admin: rename `mergepay/mergepay-*` → `syncpay-*`.
- [ ] Re-create the `v0.1.0` release (download URLs include the repo name).

## Domains / deploy

- [ ] Point `syncpay.*` (or your domain) at the Vercel project.
- [ ] Keep redirects from `mergepay.vercel.app` / `mergepay-web.vercel.app`.
- [ ] Update `homepageUrl` and any CORS `WEB_URL` on the API.

## Drips / funding

- [ ] `FUNDING.json` stays valid (owner address unchanged by a repo rename).
- [ ] Re-claim the project in Drips if the repo URL changed.
- [ ] Re-install the Drips Wave GitHub App on the renamed repo.

## Protocol (do NOT rename silently)

- [ ] `SETTLEMENT_MEMO_PREFIX` remains `"MP:"`. It is written into on-chain
      memos and matched by the API backend. Only change it with a coordinated
      backend migration that keeps accepting `MP:` for existing transactions.
- [ ] SEP-10 home domain changes only when the API is redeployed on the new domain.

## Verify

```bash
rg -i "mergepay|merge-pay|merge_pay" --hidden -g '!node_modules' -g '!.git'
```

Expected matches: only `RENAME_MAP.md`, `PLACEHOLDER_AUDIT.md`,
`INTEGRATION_GAP.md`, and this checklist (historical).
