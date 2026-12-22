# SN Sentinel

<p>
<a href="https://github.com/droman892/sn-sentinel/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/droman892/sn-sentinel/actions/workflows/ci.yml/badge.svg"></a><br>
<a href="https://github.com/droman892/sn-sentinel/actions/workflows/deploy.yml"><img alt="Deploy and ATF" src="https://github.com/droman892/sn-sentinel/actions/workflows/deploy.yml/badge.svg"></a><br>
<a href="https://github.com/droman892/sn-sentinel/actions/workflows/security.yml"><img alt="Secret Scan" src="https://github.com/droman892/sn-sentinel/actions/workflows/security.yml/badge.svg"></a><br>
<a href="https://github.com/droman892/sn-sentinel/releases"><img alt="Release" src="https://img.shields.io/github/v/release/droman892/sn-sentinel?sort=semver"></a><br>
<img alt="Unit and contract tests" src="https://img.shields.io/badge/unit%20%2B%20contract%20tests-280%20passing-brightgreen"><br>
<img alt="Coverage" src="https://img.shields.io/badge/coverage-98.8%25%20lines%20(gate%2090%25)-brightgreen"><br>
<img alt="ATF" src="https://img.shields.io/badge/ATF-9%20tests%20%C2%B7%2075%20checks-brightgreen"><br>
<img alt="Smoke test" src="https://img.shields.io/badge/post--deploy%20smoke-9%2F9-brightgreen"><br>
<img alt="WCAG" src="https://img.shields.io/badge/WCAG%202.1-AA%20contrast%20(tested)-blue"><br>
<img alt="ServiceNow SDK" src="https://img.shields.io/badge/ServiceNow%20SDK-4.15-62d84e"><br>
<img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.5-3178c6"><br>
<img alt="React" src="https://img.shields.io/badge/React-19-61dafb">
</p>

https://github.com/user-attachments/assets/0e08faa7-32b7-4ce6-9ebe-9954e91f55cf

**Physical security alarm correlation and device health, built on ServiceNow with the ServiceNow SDK (Fluent + TypeScript + React).**

Security operations centers (SOCs) receive thousands of raw alarms from access control, video and intrusion systems. Most are noise: a door held open during a delivery, one bad badge swipe. Operators stop looking, and the real event gets lost.

SN Sentinel connects those systems to ServiceNow, groups related alarms with configurable rules, links related incidents into **coordinated intrusions**, and gives operators **one actionable incident with a plain-English summary instead of dozens of raw events**, with a **response playbook** (the SOP checklist) on every incident. It also watches the health of every security device, because an offline camera is a blind spot.

> Sample history (12 sites, 59 devices): **~90% noise reduction** — about 300 alarms become about 30 incidents (1 − incidents ÷ alarms).


## Contents

1. [Architecture](#architecture)
2. [How Correlation Works](#how-correlation-works)
3. [Response Playbooks](#response-playbooks)
4. [Device Health](#device-health)
5. [SOC Dashboard](#soc-dashboard)
6. [Accessibility and Themes](#accessibility-and-themes)
7. [REST API](#rest-api-apix_2362746_sentinelv1sentinel)
8. [Integration Security (OAuth 2.0 + HMAC Signatures)](#integration-security-oauth-20--hmac-signatures)
9. [Platform Features](#platform-features)
10. [Testing and CI/CD](#testing-and-cicd)
11. [Secret Protection](#secret-protection)
12. [Releases and Versioning](#releases-and-versioning)
13. [AI: What Could Be Added, and the Trade-Offs](#ai-what-could-be-added-and-the-trade-offs)
14. [Implemented vs. Documented](#implemented-vs-documented)
15. [Run It](#run-it)
16. [Design Decisions (ADRs)](#design-decisions-adrs)
17. [Roadmap](#roadmap)

---

## Architecture

```mermaid
flowchart LR
    subgraph Sources["Security systems (simulated)"]
        ACS["Access control"]
        VMS["Video analytics"]
        IDS["Intrusion panels<br/>(Contact ID)"]
    end

    subgraph SN["ServiceNow — scope x_2362746_sentinel"]
        SIG{{"HMAC signature check<br/>+ replay window"}}
        ADP["Vendor adapters<br/>/ingest/{format}"]
        API["Alarm API v1<br/>/alarms (sync or async)"]
        LOG[("Ingest Log")]
        ENG["Correlation engine"]
        CFG[("Rules · Coordinated rules<br/>Maintenance windows · Sites (risk, time zone)")]
        ALM[("Alarm Events")]
        INC[("Security Incidents<br/>extends task · SLAs · P1 email")]
        PAR[("Coordinated Intrusion<br/>parent incident")]
        PB[("Response Playbooks (SOPs)")]
        STEP[("Response Steps<br/>who · when · note")]
        HEALTH["Device health<br/>(heartbeats, 5-min job)"]
        DEV[("Sites · Devices")]
        CMDB[("CMDB hardware CIs")]
        MNT[("Maintenance Tasks")]
        UI["React SOC dashboard<br/>real-time (AMB record watcher)"]
    end

    ACS & VMS & IDS -->|signed webhooks| SIG --> ADP --> ENG
    ACS & VMS & IDS -->|JSON alarms| API --> ENG
    API --> LOG
    ENG --> CFG
    ENG --> ALM
    ENG -->|threshold reached| INC
    INC -->|paired types at one site| PAR
    INC -->|business rule on insert| STEP
    PB --> STEP
    STEP -->|progress · MTTA · work notes| INC
    API --> HEALTH --> DEV
    DEV -->|business rule| CMDB
    HEALTH -->|2 missed heartbeats / flapping| MNT
    UI -->|GET /dashboard| API
    INC -. record events .-> UI
```

<details><summary><b>Sequence: One Signed Vendor Event Becomes a Worked Incident</b></summary>

```mermaid
sequenceDiagram
    autonumber
    participant V as Access control system
    participant API as /ingest/access-control
    participant E as Correlation engine
    participant BR as Business rules
    participant O as SOC operator (dashboard)
    V->>API: POST event + X-Sentinel-Timestamp + X-Sentinel-Signature
    API->>API: OAuth Bearer token + role · HMAC-SHA256 over raw body · replay window
    API->>E: adapted alarm (door_forced)
    E->>E: de-duplicate · maintenance · flapping · schedule · threshold
    E->>BR: insert Security Incident (P1, site risk, summary)
    BR->>BR: attach "Door forced open" playbook (5 steps)
    BR-->>O: real-time record event (AMB)
    O->>BR: complete a step on the incident form (or POST /incidents/{id}/steps/{step})
    BR->>BR: stamp user/time → progress 1/5, Acknowledged At, work note
```
</details>

<details><summary><b>Data Model</b></summary>

```mermaid
erDiagram
    SITE ||--o{ DEVICE : has
    DEVICE ||--o| CMDB_CI_HARDWARE : "synced to"
    DEVICE ||--o{ ALARM : raises
    RULE ||--o{ INCIDENT : "threshold creates"
    COORDINATED_RULE ||--o{ INCIDENT : "pairs into parent"
    INCIDENT ||--o{ ALARM : groups
    INCIDENT ||--o{ INCIDENT : "parent of"
    PLAYBOOK ||--o{ RESPONSE_STEP : "copied into"
    INCIDENT ||--o{ RESPONSE_STEP : "worked through"
    DEVICE ||--o{ MAINTENANCE_TASK : "offline / flapping"
    MAINTENANCE_WINDOW }o--|| SITE : "suppresses alarms at"
```
</details>

## How Correlation Works

For each alarm (from `/alarms` or from an adapter):

1. **Validate**, **drop duplicates** (`external_event_id`), **resolve** the device and site, **store** the alarm.
   In **async mode** (`?mode=async`) the API answers `202` here and a Script Action correlates later.
2. **Maintenance window** active for the site or device → suppressed (`maintenance_window`).
3. **Flapping device** (≥ 20 alarms in 10 min, configurable) → suppressed (`flapping`) and one maintenance task opens.
4. **Rule with a matching schedule** (any time / after hours / business hours, in the site's local time). Rules exist but none applies now → suppressed (`outside_schedule`).
5. **Attach** to an open incident with the same key whose time span (± window) contains the alarm. **Escalate** when the count reaches the rule's `escalate_at`.
6. **Below the threshold** → suppressed (`below_threshold`).
7. **Threshold reached** → one Security Incident. Priority = rule priority **adjusted by site risk** (risk ≥ 80 raises one level, ≤ 20 lowers one level), with the reason stored on the incident. A **3-line summary** (what happened / why it matters / next step) is written.
8. **Concurrency guard**: if a parallel request created a second open incident for the same key, the newer one is merged into the oldest.
9. **Coordinated rules**: a new incident plus an open incident of the paired type at the same site within N minutes → one **Coordinated Intrusion** parent (for example *badge attack, then forced door* → P1).

| Demo Rule | Threshold / Window | Priority | Schedule | Escalation |
|-----------|-------------------|----------|----------|------------|
| Door forced open | 1 / 5 min | P1 | any time | — |
| Door held open | 3 / 15 min | P3 | any time | P2 at 6 alarms |
| Invalid badge | 5 per reader / 10 min | P2 | any time | P1 at 10 alarms |
| Device tamper | 1 / 5 min | P2 | any time | — |
| Motion | 4 per site / 10 min | P3 | **after hours only** | P2 at 8 alarms |

| Coordinated Rule | Window | Priority |
|------------------|--------|----------|
| Badge attack, then forced door | 15 min | P1 |
| Tamper, then motion | 15 min | P1 |
| Forced door, then motion | 10 min | P1 |

All rules are **records, not code**: a security manager changes them without a developer or a deployment.

## Response Playbooks

Detection is half the job; a SOC is judged on **consistent response**. Every new Security Incident gets the
**standard operating procedure (SOP)** for its type as a checklist, and every step leaves an audit trail.

* **Playbooks are records** (`Response Playbook`): one per incident type, steps one per line, lowest *Order* wins. A SOC lead edits the SOP with no developer and no deployment. Seven baseline SOPs ship with the app (forced door, held door, invalid badge, tamper, motion, device offline, coordinated intrusion).
* **On insert**, a business rule copies the steps onto the incident as `Response Step` records (numbering and blank lines removed, 20 steps max).
* **Working a step** (the incident form's *Response Steps* list or `POST /incidents/{id}/steps/{step}`): business rules stamp *Completed By* / *Completed At*, update the incident's progress (`2/5`), write a work note (*"Playbook step 2/5 completed by Ana Ruiz: Call the site contact"*), and set **Acknowledged At** on the first handled step.
* **Skipping needs a reason** (auditors ask why). Steps on closed incidents are locked (`409`). Reopening a step clears its stamp.
* **MTTA** (mean time to acknowledge = first alarm → first handled step) is calculated on the server and returned by `GET /dashboard` (`mtta_minutes`).
* Menu: **Response Playbooks** and **My Pending Playbook Steps**.

## Device Health

* Devices post heartbeats to `/heartbeats`. A heartbeat **older** than the last one is ignored (`stale`), so replayed or late messages cannot fake a recovery.
* Every 5 minutes a scheduled job fires an event; a **Script Action** runs the health module (Scheduled Scripts cannot import modules; Script Actions can).
* After **2 missed heartbeats** a device goes **offline** and one maintenance task opens (High priority at critical/high sites). A heartbeat brings it **online** and closes the task with a work note.
* Each device is synced to a **CMDB hardware CI** (name, ID, IP, operational status), so it is visible to impact analysis and asset processes.
* **Demo mode** (`x_2362746_sentinel.demo_mode`, on): no real devices are connected, so the health check keeps every device alive except the ones a demo outage silenced on purpose (*Silenced* flag, cleared by the next heartbeat). A late scheduled job on a sleeping PDI therefore never takes the whole fleet offline. Turn demo mode off when real devices send heartbeats.

## SOC Dashboard

`x_2362746_sentinel_dashboard.do` — React, one `GET /dashboard` call (server-side `GlideAggregate`), updated in **real time** through the platform's AMB record watcher, plus a 15-second heartbeat sync.

![SN Sentinel SOC dashboard with sample history: KPI tiles, device health for 12 sites, open security incidents and the live alarm feed](docs/images/dashboard.png)

| Area | Content |
|------|---------|
| Header | Theme toggle (Dark default / Light) · live indicator: a moving heartbeat trace, a beacon that pulses on every 15 s sync and ripples on every real-time event, and the link state (Live · Real-Time / Reconnecting / Live · Every 15s / Connection Lost) |
| KPI tiles | Alarms received in 24 h (and how many were suppressed as noise) · open incidents (critical, coordinated) · devices offline · open maintenance tasks |
| Sites and Device Health | 12 sites in 4 state columns; one dot per device; risk score; offline sites highlighted |
| Open Security Incidents | Fixed height, scrolls; filters (search, priority, site, age) with a *# of #* count; coordinated parents with their children; Escalated tag; summary on hover; a row opens the incident (playbook steps are worked there); *View All* |
| Live Alarm Feed | Fixed height, scrolls; filters for site, outcome and alarm type with a *# of #* count; suppression reason per alarm; *View All* |
| Demo controls (admin) | Normal day · dock door · data center attack (creates a coordinated intrusion) · device outage · recover · **Live Feed** (a batch every 10 s until stopped: noise every batch, a new incident about every 20 s, a coordinated intrusion every 2 min, one device going silent about every 50 s and devices coming back at random) · Load Sample History · Reset Demo |

## Accessibility and Themes

| Area | What Was Done | How It Is Checked |
|------|---------------|-------------------|
| Themes | Dark (SOC default) and Light. All colors are tokens; the choice is remembered per browser (storage errors are handled). | `test/unit/theme.test.mts` |
| Contrast | Every text color on every surface ≥ **4.5:1** (WCAG 2.1 AA), button text ≥ 4.5:1, focus ring ≥ 3:1, in **both** themes | `test/unit/a11y-contrast.test.mts` reads the tokens from `app.css` and fails the build on a regression |
| Keyboard | Skip link; incident rows and alarm feed items open with **Enter**; visible `:focus-visible` ring | manual + review |
| Screen readers | `h1`/`h2` structure, `scope="col"` headers, labelled rows and filters, `role="status"` + `aria-live` on the live indicator and demo log, `role="alert"` for errors | manual + review |
| Motion | `prefers-reduced-motion` stops the heartbeat trace and pulses | CSS |

## REST API (`/api/x_2362746_sentinel/v1/sentinel`)

| Method | Path | Role | Purpose |
|--------|------|------|---------|
| POST | `/alarms[?mode=async]` | integration / admin | 1–200 alarms. Sync: correlation result per alarm. Async: `202`, correlated in the background. |
| POST | `/ingest/{format}` | integration / admin | Native events: `access-control`, `vms`, `contact-id` (adapters convert them to alarms). **HMAC signature policy applies** (below). |
| POST | `/heartbeats` | integration / admin | 1–500 heartbeats; recovers devices; ignores stale heartbeats |
| POST | `/health-check` | integration / admin | Runs the device health check now |
| GET | `/dashboard` | operator | All dashboard data in one call (incl. playbook steps and MTTA) |
| POST | `/incidents/{incident}/steps/{step}` | operator | `{ "action": "done" \| "skipped" \| "pending", "note": "..." }` — a note is required to skip |
| POST | `/demo/outage` | admin / integration | Simulates devices that stopped sending heartbeats |
| POST | `/demo/history` | admin | Loads ~23 h of sample history through the engine |
| POST | `/demo/reset` | admin | Deletes alarms, incidents, tasks, test devices, ingest log; keeps configuration |

Every call writes a row to the **Ingest Log** (caller, counts, status, duration), which feeds the API health metrics in `GET /dashboard`.

**Example:** a card reader reports tampering. One signed event creates one alarm and one security incident.

![Postman: POST to /ingest/access-control with a READER_TAMPER event. The response is 200 OK with incidents_created 1 and message success](docs/images/postman-request.png)

<details><summary>Example Payloads</summary>

```jsonc
// POST /alarms
{ "external_event_id": "ACS-778812", "device_id": "ACS-DC-0001", "alarm_type": "invalid_badge",
  "severity": 2, "event_time": "2026-12-21 14:05:00", "badge_id": "B-99001" }

// POST /ingest/access-control
{ "event_id": "88213", "door_id": "ACS-DC-0002", "event_type": "DOOR_FORCED_OPEN", "occurred_at": "2026-12-21T14:08:00Z" }

// POST /ingest/vms   (analytics below 0.6 confidence are dropped)
{ "event_id": "cam-4471", "camera_id": "VMS-DC-0101", "analytic": "INTRUSION", "confidence": 0.92 }

// POST /ingest/contact-id   (qualifier 1 + code 137 = new tamper; device = account-zone)
{ "account": "IDS-DC", "zone": "0201", "event": "1137", "timestamp": "2026-12-21 14:09:00" }
```
</details>

## Integration Security (OAuth 2.0 + HMAC Signatures)

**OAuth 2.0 client credentials** proves **who** is calling: each vendor system trades its client ID and secret for a 30-minute access token at `/oauth_token.do` and sends `Authorization: Bearer <token>`. The OAuth client acts as `sentinel.integration`, so the API role checks do not change, and one vendor can be revoked by deactivating its client. Setup, Postman and scripts: [docs/OAUTH.md](docs/OAUTH.md). Basic auth stays as a fallback.

A **signature** also proves the body was **not changed** and is **fresh**.

```
X-Sentinel-Timestamp: 1798000000
X-Sentinel-Signature: sha256=<hex HMAC-SHA256(secret, timestamp + "." + raw body)>
```

| Property | Default | Meaning |
|----------|---------|---------|
| `x_2362746_sentinel.webhook.signature_mode` | `required` | `off` · `optional` (check when signed) · `required` (every request signed and fresh) |
| `x_2362746_sentinel.webhook.replay_window_seconds` | `300` | Timestamps older or newer than this are refused (`401`) |
| `x_2362746_sentinel.webhook.secret` | — | **Not in source control.** Created per instance by an admin (private, admin-only). |

* Constant-time comparison; the timestamp is inside the signature, so an old signature cannot be re-used with a new time. Replays inside the window cannot create a second incident (`external_event_id` de-duplication).
* Refusals are written to the Ingest Log with status `401` and the reason.
* The SHA-256/HMAC code is pure TypeScript (no Glide APIs), tested in Node against `node:crypto` and RFC 4231 vectors, and on the instance by ATF.
* `npm run sim -- webhook` sends signed vendor events when `SN_WEBHOOK_SECRET` is set. Full guide and rotation: [docs/WEBHOOK-SECURITY.md](docs/WEBHOOK-SECURITY.md).

## Platform Features

| Feature | How |
|---------|-----|
| SLAs (24×7) | P1 response 15 min, P2 response 30 min, P1 resolution 4 h |
| Notification | Email to the assignment group when an incident is created as, or escalated to, P1 (includes the summary) |
| Data retention | Table Cleaner: suppressed alarms after 90 days, ingest log after 30 days |
| CMDB | Business rule + cross-scope privileges keep one `cmdb_ci_hardware` CI per device |
| Security | Roles `operator` / `admin` / `integration`; 42 table ACLs; role check in every API route; HMAC webhook signatures; web-service-only integration user |

---

## Testing and CI/CD

Six test layers, from fastest to most real:

| Layer | Command | What It Proves | Result |
|-------|---------|----------------|--------|
| **Unit** (Node, no instance) | `npm test` | Pure rules: correlation, schedules, site risk, escalation, flapping, coordinated pairs, summaries, adapters, HMAC/SHA-256, playbook rules, theme, contrast, secret scanner | **280 passing** (unit + contract) |
| **Contract** (Node) | `npm run test:contract` | Recorded vendor payloads map to the alarm contract; every field the React client reads is required by the `/dashboard` JSON schema | included above |
| **Coverage gate** | `npm run test:coverage` | Lines ≥ 90 %, functions ≥ 85 %, branches ≥ 80 % on the pure modules, or CI fails | **98.8 % lines** |
| **Build** | `npm run build` | Type check, Fluent validation, React bundle | ✅ |
| **ATF** on the instance (rolled back) | `npm run test:atf` | Correlation end to end, advanced correlation, health, integrations + CMDB, REST validation, 403 without a role, operator ACLs, **response playbooks**, **webhook signatures** | **9 tests, 75 checks** |
| **Post-deploy smoke** (live HTTP) | `npm run test:smoke` | Real auth, ACLs and routing; live `/dashboard` against the client contract; signed / wrong-key / stale webhooks | **9/9** |
| Load test | `npm run test:load -- --alarms 2000 --batch 100` | Throughput and latency | below |

> The smoke test earned its place on day one: on the instance, `request.body.dataString` can be read only once, so the first version of the signature check (which read it before the parser) broke signed ingestion. Mock-based tests could not see it; the live check did. The ATF mocks now use a read-once body too. ([ADR 0009](docs/adr/0009-test-layers-and-post-deploy-smoke.md))

**Measured on the PDI** (batches of 100, one client): sync **~37 alarms/s** (≈2.7 s per batch, full correlation); async **~99 alarms/s** accepted (≈1 s per batch, `202`), background correlation of 300 alarms in ~15 s.

| Workflow | Trigger | Does |
|----------|---------|------|
| **CI** | every push and PR | secret scan → unit + contract tests (JUnit report) → coverage gates (summary + lcov artifact) → build |
| **Deploy and ATF** | push to `main`, manual, weekday nights | tests → build → wake PDI → `now-sdk install` → ATF suite → smoke test. Skips with a notice until the instance secrets are set. |
| **Secret Scan** | every push and PR, weekly | gitleaks over the **full history** + the project scanner |
| **Release** | tag `vX.Y.Z` | version check → tests → build → GitHub Release with the app package, checksum and changelog notes |

Failures open a GitHub issue (closed automatically on recovery) and can post to Slack or Teams. Details: [docs/CI-CD.md](docs/CI-CD.md).

## Secret Protection

The repository is public, so secrets are kept out by **four independent layers**:

1. **Design** — the webhook secret and instance credentials live only on the instance or in GitHub Actions secrets; local scripts read them from the environment or a git-ignored `.env.local` ([.env.example](.env.example) shows the names).
2. **Git hooks** — `.githooks/pre-commit` runs `scripts/check-secrets.mjs --staged` and blocks the commit (installed by `npm install`). `.githooks/pre-push` runs the same full-history gitleaks scan as CI and blocks the push.
3. **CI** — the same scanner on every push, plus **gitleaks over every commit in history** ([.gitleaks.toml](.gitleaks.toml) adds ServiceNow rules: credentialed instance URLs, `SN_PASSWORD`-style assignments, session cookies).
4. **GitHub** — secret scanning and push protection are enabled on the repository.

Details and the incident procedure (rotate first, then clean history): [SECURITY.md](SECURITY.md).

## Releases and Versioning

* **Semantic Versioning.** `package.json` is the single source of the version; the ServiceNow app version follows it.
* **[CHANGELOG.md](CHANGELOG.md)** in *Keep a Changelog* format; the release workflow publishes the matching section as the GitHub Release notes.
* **Tag to release:** bump the version, add the changelog section, merge, then `git tag vX.Y.Z && git push --tags`. The workflow refuses a tag that does not match `package.json`. Steps: [docs/RELEASING.md](docs/RELEASING.md).

---

## AI: What Could Be Added, and the Trade-Offs

This project uses **no paid AI**, and **no AI at runtime by default**.

* **Why no free AI at runtime?** ServiceNow's own generative AI (Now Assist) is not available on Personal Developer Instances and needs a paid license in production. Free tiers of public LLM APIs exist, but they send security data (badge IDs, door locations, incident timelines) to a third party, and some free tiers allow the provider to use the data for training. For physical security data that is the wrong default.
* **What is used instead:** the **rule-based incident summary** (what happened / why it matters / next step), built from the data. It is free, instant, deterministic, testable, and nothing leaves the instance.
* **The hook is ready:** set `x_2362746_sentinel.ai.endpoint` (any OpenAI-compatible `/chat/completions` URL) and `x_2362746_sentinel.ai.model` (and, if needed, a private `x_2362746_sentinel.ai.api_key`), and the summary is rewritten by a model; any error keeps the rule-based text. The prompt builder and response parser are unit tested. A self-hosted model would keep data inside the network at no license cost; to reach it through a MID Server, the call needs one more setting (not built yet).

| AI Improvement | Value | Trade-Offs |
|----------------|-------|------------|
| **AI triage agent** (`AiAgent` in the SDK; [design below](#ai-triage-agent-design-not-built)) | Collects the context and recommends the next step; a person approves | Paid license; not on PDIs; needs an evaluation set and human approval for each action |
| **LLM incident summary** (rewrite the rule-based text) | More natural language for the operator | Cost per call; data leaves the instance (unless self-hosted / Now Assist); non-deterministic text; must never add facts (prompt forbids it, but it needs review) |
| **Now Assist skill** (`NowAssistSkillConfig` in the SDK) | Native, governed, data stays in the ServiceNow trust boundary | Paid license (Pro Plus / Enterprise Plus); not on PDIs |
| **Anomaly detection on alarm rates** (per device / site / hour) | Finds unusual patterns that fixed thresholds miss | Needs weeks of history; false positives at first; explainability for operators |
| **Predictive Intelligence: similar incidents** | "This looks like SSI0001042 last month — resolved by…" | Needs training data; limited on PDIs; model upkeep |
| **Auto-tuning of thresholds** (suggest new rule values from history) | Less manual tuning, lower noise | A human must approve every change; a bad suggestion can hide real events |
| **Natural-language search** ("forced doors at data centers this week") | Faster investigation | Must translate to safe, scoped queries; ACLs must still apply |
| **Video/vision triage** (classify motion as person / vehicle / animal) | Big noise reduction for camera alarms | Heavy compute; privacy rules for video; usually done in the VMS, not in ServiceNow |
| **Vendor adapter mapping** (draft an adapter and its tests from sample events) | Connects a new security system faster; today each new format needs a developer | A developer reviews the mapping; contract tests must pass before release; sample events can contain personal data |
| **Device failure prediction** (from heartbeat gaps, flapping and repair history) | Repairs a camera or reader before it becomes a blind spot; today the app reacts after 2 missed heartbeats | Needs months of real device history (demo data cannot prove it); false warnings cost site visits |
| **Automatic low-risk actions** (open a repair task, ask the site contact, draft the shift report) | Less routine work for operators | Only actions that are easy to undo; high-risk actions still need approval; every action is logged; starts only after the triage agent is proven |
| **AI-assisted development** (used for this project) | Faster scaffolding, tests and docs | Every change still needs review and tests (CI enforces them) |

### AI Triage Agent (Design, Not Built)

> **Status:** design only. AI Agents need a Now Assist license and are not available on a PDI, so nothing in this section runs today.

**Principle: rules decide, AI advises, a person approves.** The correlation engine still creates the incident and sets its priority, because those results must be repeatable and auditable. The agent does the reading that an operator does in the first minutes, and recommends the next step.

```mermaid
flowchart LR
    INC[("New P1 / P2<br/>Security Incident")] -->|async trigger| AG["Triage agent"]
    AG -->|reads| CTX[("Alarms · site risk · device health<br/>maintenance windows · playbook · past incidents")]
    AG --> REC["Recommendation<br/>+ evidence + confidence"]
    REC --> OP{"Operator"}
    OP -->|approves| ACT["Work note · playbook step<br/>maintenance task"]
    OP -->|rejects + reason| FB[("Feedback for evaluation")]
```

| Tool | What It Does | Mode |
|------|--------------|------|
| Get incident context | Reads the incident, its alarms, the site and the device | `autopilot` (read only) |
| Check device and maintenance | Reads heartbeats, open tasks and maintenance windows, to separate a fault from a threat | `autopilot` (read only) |
| Find similar incidents | Reads closed incidents at the same site or device and how they ended | `autopilot` (read only) |
| Add triage note | Writes the recommendation, with links to the evidence, as a work note | `copilot` (operator approves) |
| Update a playbook step or open a maintenance task | Uses the existing business rules, so the audit trail stays the same | `copilot` (operator approves) |

**Example output:** *"Likely a real intrusion (high confidence). Six denied badges at the mantrap, then the server hall door was forced 3 minutes later. Both devices are online and no maintenance window is active. Next: playbook step 1, check live video."*

**Guardrails**

* **Never allowed:** change a priority, close or suppress an incident, edit a rule, or contact the police. No tool exists for these actions.
* **Least privilege:** the agent has its own execute ACL (`securityAcl`), and `dataAccess` limits it to the operator role. Table ACLs still apply.
* **Untrusted input:** text from vendor events is data, not instructions. The tools return selected fields, not the raw payload.
* **Evidence required:** each statement names an alarm, device or incident. With no evidence, the agent answers "not enough information".
* **Fails safe:** it runs after the incident exists and outside the alarm request. If it is slow or fails, the rule-based summary and the playbook are already there.

**How to prove it before release:** replay closed incidents with known results and compare the recommendation with the real outcome. Then run it in shadow mode, where operators do not see the output. Track agreement rate, missed real threats (the most important number), unsupported statements, time to acknowledge, and cost per incident.

**How to build it:** `AiAgent` in Fluent with script tools that call the existing typed modules, in the same repository, tests and pipeline. Add more agents with `AiAgenticWorkflow` (for example investigation or shift reports) only when one agent is proven.

---

## Implemented vs. Documented

| Item | Status |
|------|--------|
| Coordinated intrusion, escalation, schedules, maintenance windows, flapping, site risk, merge guard, async mode | ✅ Implemented + ATF |
| Response playbooks (SOP steps, audit trail, MTTA) and HMAC webhook signatures | ✅ Implemented + unit + ATF + smoke |
| Dark and light themes, WCAG AA contrast, keyboard and screen-reader support | ✅ Implemented + contrast test |
| Secret scanning (pre-commit, CI, gitleaks history, GitHub push protection), SemVer releases | ✅ Implemented |
| Vendor adapters, ingest log, API health, stale heartbeats, CMDB sync, SLAs, P1 email, table cleaner, real-time dashboard, typed REST handlers | ✅ Implemented (+ unit / ATF tests) |
| Rule-based summary; optional LLM hook | ✅ Implemented (LLM off by default) |
| AI triage agent | 📄 Design only ([design](#ai-triage-agent-design-not-built)): needs a Now Assist license |
| REST rate limiting | 📄 Documented: use a *Rate Limit Rule* for the `integration` role on the SN Sentinel API (left out so a misconfigured limit cannot block the demo) |
| OAuth 2.0 client credentials for integrations | ✅ Implemented ([docs/OAUTH.md](docs/OAUTH.md)): short-lived Bearer tokens per vendor; Basic auth kept as fallback; HMAC stays as the body-integrity layer |
| mTLS for integrations | 📄 Documented next step: client certificates per vendor, no API code change |
| Configurable Workspace (UI Builder) | 📄 Documented next step: list + record pages and the alarm timeline in a SOC workspace |
| On-call scheduling, domain separation, Now Assist | 📄 Need plugins or licenses not available on a PDI |

---

## Run It

Requirements: Node.js 22+, a ServiceNow instance (Australia release or later), admin access.

```powershell
npm install -g @servicenow/sdk@4.15.0
now-sdk auth --add https://<instance>.service-now.com --type basic --alias pdi
npm install
npm test
npm run build
now-sdk install --auth pdi
```

On the instance: create `sentinel.integration` (web service access only) with roles `x_2362746_sentinel.integration` + `snc_basic_auth_api_access`; create the OAuth client for integrations ([docs/OAUTH.md](docs/OAUTH.md#instance-setup-once-per-instance)); give yourself `x_2362746_sentinel.admin`; set `sn_atf.runner.enabled = true` for ATF; create the private property `x_2362746_sentinel.webhook.secret` in the app scope ([how](docs/WEBHOOK-SECURITY.md#set-up-the-secret)). Then open **SN Sentinel > SOC Dashboard**, click **Reset Demo** and **Load Sample History**.

```powershell
npm run sim:test-oauth        # checks the OAuth token + an API call (client ID / secret in the dialog)
npm run sim:oauth             # demo story through the API with OAuth
npm run sim:test-login        # checks the Basic auth login (fallback)
npm run sim:win               # demo story through the API
npm run sim:win -- health     # two devices go silent → maintenance tasks
npm run sim:win -- webhook    # signed vendor events (set SN_WEBHOOK_SECRET)
npm run test:atf              # ATF suite (SN_INSTANCE_URL, SN_USER, SN_PASSWORD)
npm run test:smoke            # live checks (SN_INSTANCE_URL + SN_AUTH_ALIAS=pdi, or SN_USER/SN_PASSWORD)
```

## Design Decisions (ADRs)

Each significant decision is recorded as an Architecture Decision Record in [docs/adr](docs/adr/README.md): context, decision, consequences and the options that were rejected.

| # | Decision |
|---|----------|
| [0001](docs/adr/0001-record-architecture-decisions.md) | Record architecture decisions |
| [0002](docs/adr/0002-servicenow-sdk-fluent-scoped-app.md) | Build a scoped app in code with the ServiceNow SDK (Fluent) |
| [0003](docs/adr/0003-pure-rule-modules.md) | Keep decisions in pure modules, Glide access at the edges |
| [0004](docs/adr/0004-suppress-dont-drop.md) | Suppress noise with a reason instead of dropping it |
| [0005](docs/adr/0005-async-correlation-via-events.md) | Async correlation through events and Script Actions |
| [0006](docs/adr/0006-real-time-amb-with-heartbeat-sync.md) | Real-time dashboard with AMB plus a 15 s heartbeat sync |
| [0007](docs/adr/0007-rule-based-summaries-no-paid-ai.md) | Rule-based summaries; AI as an optional, off-by-default hook |
| [0008](docs/adr/0008-hmac-webhook-signatures.md) | HMAC-SHA256 webhook signatures with a replay window |
| [0009](docs/adr/0009-test-layers-and-post-deploy-smoke.md) | Six test layers, including a post-deploy smoke test |
| [0010](docs/adr/0010-playbooks-as-records.md) | Response playbooks as editable records with per-step audit |
| [0011](docs/adr/0011-secrets-never-in-the-repo.md) | Secrets never in the repository: four layers of protection |
| [0012](docs/adr/0012-oauth-client-credentials-for-integrations.md) | OAuth 2.0 client credentials for integrations |

## Roadmap

| Next | Why |
|------|-----|
| Configurable Workspace (UI Builder) for SOC agents | Native agent experience; the dashboard becomes the landing page |
| mTLS for integrations; CI on OAuth | No secret on the wire; retire Basic auth for the SDK CLI and CI too |
| Site map / floor-plan view | Operators think in places: devices and alarms on a plan |
| Video verification link on incidents (VMS clip / thumbnail) | Video check is step 1 of most playbooks |
| Bi-directional close back to the source system | The alarm also closes in the access control / VMS console |
| Noisy-device report and predictive device health | Fix noise at the source; flag devices before they fail |
| Performance Analytics (MTTA / MTTR / noise trends) | Weekly trends, not only live numbers |
| Flow Designer actions and subflows | Admins extend the response with no code |
| Multi-tenant (MSP) mode | One SOC serving many customers |
