#!/usr/bin/env node
// Publishes the Wave issue queue from docs/wave/ISSUES.md.
// Idempotent: skips any issue whose title already exists (open or closed).
// Dry-run by default. Use --apply to actually create issues.
//
//   node scripts/wave-create-issues.mjs                # preview
//   node scripts/wave-create-issues.mjs --apply        # create
//   node scripts/wave-create-issues.mjs --apply --repo owner/name

import { execFileSync } from "node:child_process";

const args = process.argv.slice(2);
const apply = args.includes("--apply");
const repoArg = args.find((a) => a.startsWith("--repo="));
const repo = repoArg ? repoArg.split("=")[1] : process.env.GH_REPO || "Olumide-01/syncpay-web";

const gh = (a, opts = {}) => execFileSync("gh", a, { encoding: "utf8", ...opts });

const palette = {
  trivial: "0e8a16",
  medium: "fbca04",
  high: "d93f0b",
  "good first issue": "7057ff",
  "Stellar Wave": "1d76db",
  bug: "d73a4a",
  enhancement: "a2eeef",
  documentation: "0075ca",
  docs: "0075ca",
};

const issues = [
  {
    title: "test(e2e): real-backend smoke path (login → group → expense → settle)",
    labels: ["enhancement", "testing", "complexity: high", "Stellar Wave"],
    body: `**Context:** Playwright specs intercept all \`/api/**\`; none verifies the real stack.

**Scope:** \`e2e/real-smoke.spec.ts\`, a CI service for \`syncpay-api\`, wallet mock only for the extension.

**Acceptance**
- [ ] Boots API + web, logs in (mock signing), creates a group, adds an expense, settles.
- [ ] Runs in CI behind an env flag and is not flaky.
- [ ] Documented in \`e2e/README.md\`.

**Out of scope:** mainnet; real anchor onboarding.`,
  },
  {
    title: "fix(fonts): self-host fonts so next build works offline",
    labels: ["bug", "frontend", "complexity: medium", "Stellar Wave"],
    body: `**Context:** \`next/font/google\` fetches at build time; offline builds fail.

**Scope:** \`src/app/layout.tsx\`, \`src/app/globals.css\`, \`tailwind.config.ts\`.

**Acceptance**
- [ ] \`next build\` succeeds with no network.
- [ ] Typography unchanged (Archivo Black / Space Grotesk / IBM Plex Mono).
- [ ] Fonts committed with an OFL license note.

**Out of scope:** design changes.`,
  },
  {
    title: "refactor(anchor): collapse the two Sep24Modal implementations",
    labels: ["refactor", "stellar", "complexity: high", "Stellar Wave"],
    body: `**Context:** \`src/components/anchor/Sep24Modal.tsx\` and \`src/components/anchors/Sep24Modal.tsx\` both implement SEP-24.

**Scope:** unify into one canonical component; keep a thin compatibility export if needed.

**Acceptance**
- [ ] One implementation; all imports updated.
- [ ] Existing anchor tests pass; duplicate tests removed.
- [ ] No regression in deposit/withdraw/iframe/popup.

**Out of scope:** new anchor features.`,
  },
  {
    title: "refactor(types): replace remaining any/as any (30 sites)",
    labels: ["refactor", "complexity: high", "Stellar Wave"],
    body: `**Context:** ~30 \`any\`/\`as any\` sites weaken the strict TS guarantee.

**Scope:** \`src/lib/**\`, \`src/components/**\`.

**Acceptance**
- [ ] \`rg -n ": any\\\\b|as any\\\\b|<any>" src\` returns 0.
- [ ] Typecheck/lint/tests pass.

**Out of scope:** runtime behaviour changes.`,
  },
  {
    title: "a11y: focus trap + restoration for all dialogs and drawers",
    labels: ["accessibility", "design", "good first issue", "complexity: medium", "Stellar Wave"],
    body: `**Context:** focus containment is inconsistent across modals/drawers.

**Scope:** shared \`useDialogFocus\`/\`AccessibleDialog\`; apply to remaining dialogs.

**Acceptance**
- [ ] Tab/Shift+Tab cycle inside; Escape closes the topmost only.
- [ ] Focus returns to the trigger on close.
- [ ] Keyboard tests cover drawer + receipt preview.

**Out of scope:** visual redesign.`,
  },
  {
    title: "security(api): rate-limit the BFF proxy",
    labels: ["security", "complexity: high", "Stellar Wave"],
    body: `**Context:** the catch-all proxy (\`src/app/api/[...path]/route.ts\`) has no limits.

**Scope:** reuse \`src/lib/rateLimiter.ts\`, key by IP + token.

**Acceptance**
- [ ] 429 with canonical error body on abuse.
- [ ] Limits configurable via env.
- [ ] Tests cover window reset.

**Out of scope:** distributed rate limiting.`,
  },
  {
    title: "test(stellar): real-backend settlement matrix",
    labels: ["stellar", "testing", "complexity: high", "Stellar Wave"],
    body: `**Context:** settlement confirm matrix is mostly unit-tested.

**Scope:** \`src/lib/submission.ts\`, \`src/lib/stellar/*\`, new integration tests.

**Acceptance**
- [ ] Covers xdr_mismatch, no_share, already_settled, account_unfunded, wrong network.
- [ ] Asserts displayed amount/dest/memo equal the signed XDR.

**Out of scope:** Horizon load testing.`,
  },
  {
    title: "feat(deep-link): open a specific expense from a URL",
    labels: ["feature", "good first issue", "complexity: medium", "Stellar Wave"],
    body: `**Context:** only group/join deep links exist.

**Scope:** \`src/lib/deepLink.ts\`, an \`/e/[id]\` route.

**Acceptance**
- [ ] A valid link opens the expense; invalid resolves to 404.
- [ ] Works when logged in and via login return.

**Out of scope:** public unauthenticated views.`,
  },
  {
    title: "test(a11y): add an axe gate to CI",
    labels: ["accessibility", "testing", "complexity: medium", "Stellar Wave"],
    body: `**Context:** a11y is tested piecemeal.

**Scope:** Playwright + \`@axe-core/playwright\`.

**Acceptance**
- [ ] Key routes pass axe; CI fails on violations.
- [ ] Baseline documented.

**Out of scope:** full WCAG certification.`,
  },
  {
    title: "perf: add bundle analyzer + per-route budgets",
    labels: ["performance", "complexity: medium", "Stellar Wave"],
    body: `**Context:** there is no bundle-size guard.

**Scope:** \`next.config.mjs\`, CI artifact.

**Acceptance**
- [ ] Analyzer report uploaded per PR.
- [ ] Route budgets enforced.

**Out of scope:** major refactors.`,
  },
  {
    title: "feat(offline): replay queued expenses on reconnect",
    labels: ["feature", "frontend", "complexity: high", "Stellar Wave"],
    body: `**Context:** an offline store exists but replay is incomplete.

**Scope:** \`src/lib/store/offlineStore.ts\`, \`src/lib/offlineSync.ts\`.

**Acceptance**
- [ ] Queued expenses replay on reconnect, idempotently.
- [ ] UI shows pending → synced/failed.

**Out of scope:** conflict-resolution UI.`,
  },
  {
    title: "test(split): property tests for remainder rounding",
    labels: ["testing", "good first issue", "complexity: medium", "Stellar Wave"],
    body: `**Context:** rounding must never lose or create stroops.

**Scope:** \`src/lib/split.ts\` + fast-check.

**Acceptance**
- [ ] Property: sum of shares equals total for random inputs.
- [ ] Edge cases: 0, 1, large, many participants.

**Out of scope:** currency conversion.`,
  },
  {
    title: "chore(deps): remove unused dependencies",
    labels: ["chore", "good first issue", "complexity: trivial", "Stellar Wave"],
    body: `**Context:** \`doctrine\` and others look unused.

**Scope:** \`package.json\`, run \`knip\`.

**Acceptance**
- [ ] \`knip\` reports no unused deps.
- [ ] \`npm ci && build && test\` pass.

**Out of scope:** dependency upgrades.`,
  },
  {
    title: "docs(security): document the threat model",
    labels: ["docs", "security", "complexity: medium", "Stellar Wave"],
    body: `**Context:** SECURITY.md covers reporting, not the threat model.

**Scope:** \`docs/security-model.md\`.

**Acceptance**
- [ ] Documents auth/token handling, XSS surface, signing verification, invite links.
- [ ] Linked from SECURITY.md and docs/SUMMARY.md.

**Out of scope:** audit claims.`,
  },
];

function existingTitles() {
  const json = gh([
    "issue", "list",
    "--repo", repo,
    "--state", "all",
    "--limit", "500",
    "--json", "title",
  ]);
  return new Set(JSON.parse(json).map((i) => i.title.trim().toLowerCase()));
}

function existingLabels() {
  const json = gh(["label", "list", "--repo", repo, "--limit", "200", "--json", "name"]);
  return new Set(JSON.parse(json).map((l) => l.name));
}

function ensureLabel(name, have) {
  if (have.has(name)) return;
  const color = palette[name] || "ededed";
  console.log(`  + create label: ${name}`);
  if (apply) {
    gh(["label", "create", name, "--repo", repo, "--color", color, "--force"]);
  }
  have.add(name);
}

function main() {
  console.log(`Repo: ${repo}  mode: ${apply ? "APPLY" : "DRY-RUN"}`);
  const titles = existingTitles();
  const labels = existingLabels();

  for (const issue of issues) {
    if (titles.has(issue.title.trim().toLowerCase())) {
      console.log(`skip (exists): ${issue.title}`);
      continue;
    }
    console.log(`create: ${issue.title}`);
    issue.labels.forEach((l) => ensureLabel(l, labels));
    if (!apply) continue;
    gh([
      "issue", "create",
      "--repo", repo,
      "--title", issue.title,
      "--body", issue.body,
      "--label", issue.labels.join(","),
    ]);
    titles.add(issue.title.trim().toLowerCase());
  }
  console.log(apply ? "Done." : "Dry-run only. Re-run with --apply to create.");
}

main();
