# CI/CD

Two GitHub Actions workflows build, test and deploy SN Sentinel.

```mermaid
flowchart LR
    PR["Push / pull request<br/>any branch"] --> CI
    MAIN["Push to main<br/>manual run<br/>weekday nights"] --> DEP
    subgraph CI["CI (ci.yml)"]
        U["141 unit tests<br/>node --test"] --> B["now-sdk build<br/>type check Â· Fluent Â· React"]
        B --> A["Build package<br/>artifact"]
    end
    subgraph DEP["Deploy and ATF (deploy.yml)"]
        U2["Unit tests + build"] --> W["Wake the PDI"] --> I["now-sdk install"] --> ATF["ATF suite on the instance<br/>7 tests Â· 54 checks"]
    end
    CI --> N["Notify"]
    DEP --> N
    N --> GH["GitHub issue<br/>(opens on failure, closes on fix)"]
    N --> SL["Slack / Teams<br/>(optional)"]
    N --> EM["Email<br/>(GitHub default)"]
```

| Workflow | Runs on | Needs instance? | Steps |
|----------|---------|-----------------|-------|
| **CI** (`.github/workflows/ci.yml`) | every push and pull request | No | `npm ci` â†’ secret scan â†’ unit + contract tests (JUnit report) â†’ coverage gates (summary + lcov artifact) â†’ `now-sdk build` â†’ upload the build package |
| **Deploy and ATF** (`.github/workflows/deploy.yml`) | push to `main`, manual, weekdays 09:17 UTC | Yes | unit tests â†’ build â†’ wake PDI â†’ `now-sdk install` â†’ ATF suite via the CI/CD API (JUnit report + summary) â†’ post-deploy smoke test. **Skipped with a notice** until the instance secrets are set. |
| **Secret Scan** (`.github/workflows/security.yml`) | every push and pull request, weekly | No | gitleaks over the full history (`.gitleaks.toml`) + `scripts/check-secrets.mjs` |
| **Release** (`.github/workflows/release.yml`) | tag `vX.Y.Z` | No | tag = `package.json` version â†’ secret scan â†’ tests + coverage gates â†’ build â†’ GitHub Release (zip, checksum, lcov, changelog notes). See [RELEASING.md](RELEASING.md). |

## Tests

| Layer | Where | Command | What it proves |
|-------|-------|---------|----------------|
| Unit + contract (242 tests) | Node.js, no instance | `npm test` | Correlation rules, schedules, site risk, escalation, flapping, coordinated pairs, summaries, adapters, HMAC/SHA-256, playbook rules, theme, WCAG contrast, secret scanner, LLM prompt/parse, CMDB mapping, health rules, real-time watcher, sample history; vendor payload fixtures; client â†” `/dashboard` schema |
| Coverage gate | Node.js | `npm run test:coverage` | Lines â‰¥ 90 %, functions â‰¥ 85 %, branches â‰¥ 80 % on the pure modules (currently 98.7 % lines) |
| Build | Node.js | `npm run build` | TypeScript type check, Fluent metadata validation, React bundle |
| ATF (9 tests, 73 checks) | On the instance | `npm run test:atf` | Correlation end to end, advanced correlation (coordinated, escalation, schedules, windows, flapping, merge, async), device health, integrations + CMDB, REST validation, 403 without a role, operator ACLs, response playbooks, webhook signatures |
| Post-deploy smoke (9 checks) | Live instance over HTTP | `npm run test:smoke` | Real auth, ACLs and routing; live `/dashboard` against the client JSON schema; unsigned / signed / wrong-key / stale webhooks; read-only |

ATF tests run as dedicated test users with the app's roles, and ATF rolls back every record they create.

## One-time setup

### 1. Repository secrets

GitHub â†’ **Settings â†’ Secrets and variables â†’ Actions â†’ New repository secret**:

| Secret | Required | Value |
|--------|----------|-------|
| `SN_INSTANCE_URL` | yes | `https://dev530340.service-now.com` |
| `SN_USER` | yes | A user that can install apps and run ATF (on a PDI: `admin`, or a dedicated `sentinel.ci` user with `admin` + `snc_basic_auth_api_access`) |
| `SN_PASSWORD` | yes | That user's password |
| `SLACK_WEBHOOK_URL` | no | Slack incoming webhook â†’ a message for every Deploy/ATF result and every CI failure |
| `TEAMS_WEBHOOK_URL` | no | Microsoft Teams incoming webhook (same messages) |
| `SN_WEBHOOK_SECRET` | no | Same value as the instance property `x_2362746_sentinel.webhook.secret`; enables the signed-webhook smoke checks |

### 2. Environment (optional approval gate)

GitHub â†’ **Settings â†’ Environments â†’ New environment** â†’ `pdi`. Add yourself as a required reviewer if every deploy needs a click.

### 3. On the instance

* `sn_atf.runner.enabled` = `true` (ATF is off by default on new instances).
* The CI user needs `snc_basic_auth_api_access` (this PDI restricts Basic auth from 2026-12-19).
* Plugin **CI/CD REST API** (`com.sn_cicd_spoke`) is active (it is on this PDI).

### 4. Badges

The README badges point to `droman892/sn-sentinel`.

## Notifications

| Channel | When |
|---------|------|
| **GitHub issue** labeled `ci-failure`, assigned to the person who pushed | A workflow fails on a branch (not on pull requests). Later failures add a comment. The issue closes automatically when the workflow passes again. |
| **Email** | GitHub emails you about failed runs that you triggered (default in *Settings â†’ Notifications â†’ Actions*). Issue assignment also emails you. |
| **Slack / Teams** | Every result, when the webhook secret is set |
| **Pull request check** | The "Unit tests" and "ATF (instance)" reports show on the PR and in the run summary |

## Run the same checks locally

```powershell
npm test                    # unit tests
npm run build               # build
$env:SN_INSTANCE_URL="https://dev530340.service-now.com"; $env:SN_USER="admin"
$env:SN_PASSWORD = Read-Host "Password"    # not stored
npm run test:atf            # ATF suite on the instance
```
