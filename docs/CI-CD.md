# CI/CD

Two GitHub Actions workflows build, test and deploy SN Sentinel.

```mermaid
flowchart LR
    PR["Push / pull request<br/>any branch"] --> CI
    MAIN["Push to main<br/>manual run<br/>weekday nights"] --> DEP
    subgraph CI["CI (ci.yml)"]
        U["141 unit tests<br/>node --test"] --> B["now-sdk build<br/>type check · Fluent · React"]
        B --> A["Build package<br/>artifact"]
    end
    subgraph DEP["Deploy and ATF (deploy.yml)"]
        U2["Unit tests + build"] --> W["Wake the PDI"] --> I["now-sdk install"] --> ATF["ATF suite on the instance<br/>7 tests · 54 checks"]
    end
    CI --> N["Notify"]
    DEP --> N
    N --> GH["GitHub issue<br/>(opens on failure, closes on fix)"]
    N --> SL["Slack / Teams<br/>(optional)"]
    N --> EM["Email<br/>(GitHub default)"]
```

| Workflow | Runs on | Needs instance? | Steps |
|----------|---------|-----------------|-------|
| **CI** (`.github/workflows/ci.yml`) | every push and pull request | No | `npm ci` → unit tests (JUnit report) → `now-sdk build` → upload the build package |
| **Deploy and ATF** (`.github/workflows/deploy.yml`) | push to `main`, manual, weekdays 09:17 UTC | Yes | unit tests → build → wake PDI → `now-sdk install` → ATF suite via the CI/CD API (JUnit report + summary). **Skipped with a notice** until the instance secrets are set. |

## Tests

| Layer | Where | Command | What it proves |
|-------|-------|---------|----------------|
| Unit (141 tests) | Node.js, no instance | `npm test` | Correlation rules, schedules, site risk, escalation, flapping, coordinated pairs, summaries, adapters, LLM prompt/parse, CMDB mapping, health rules, real-time watcher, sample history, dashboard helpers |
| Build | Node.js | `npm run build` | TypeScript type check, Fluent metadata validation, React bundle |
| ATF (7 tests, 54 checks) | On the instance | `npm run test:atf` | Correlation end to end, advanced correlation (coordinated, escalation, schedules, windows, flapping, merge, async), device health, integrations + CMDB, REST validation, 403 without a role, operator ACLs |

ATF tests run as dedicated test users with the app's roles, and ATF rolls back every record they create.

## One-time setup

### 1. Repository secrets

GitHub → **Settings → Secrets and variables → Actions → New repository secret**:

| Secret | Required | Value |
|--------|----------|-------|
| `SN_INSTANCE_URL` | yes | `https://dev530340.service-now.com` |
| `SN_USER` | yes | A user that can install apps and run ATF (on a PDI: `admin`, or a dedicated `sentinel.ci` user with `admin` + `snc_basic_auth_api_access`) |
| `SN_PASSWORD` | yes | That user's password |
| `SLACK_WEBHOOK_URL` | no | Slack incoming webhook → a message for every Deploy/ATF result and every CI failure |
| `TEAMS_WEBHOOK_URL` | no | Microsoft Teams incoming webhook (same messages) |

### 2. Environment (optional approval gate)

GitHub → **Settings → Environments → New environment** → `pdi`. Add yourself as a required reviewer if every deploy needs a click.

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
| **Email** | GitHub emails you about failed runs that you triggered (default in *Settings → Notifications → Actions*). Issue assignment also emails you. |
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
