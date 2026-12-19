# SN Sentinel

[![CI](https://github.com/droman892/sn-sentinel/actions/workflows/ci.yml/badge.svg)](https://github.com/droman892/sn-sentinel/actions/workflows/ci.yml)
[![Deploy and ATF](https://github.com/droman892/sn-sentinel/actions/workflows/deploy.yml/badge.svg)](https://github.com/droman892/sn-sentinel/actions/workflows/deploy.yml)
![Unit tests](https://img.shields.io/badge/unit%20tests-141%20passing-brightgreen)
![ATF](https://img.shields.io/badge/ATF-7%20tests%20%C2%B7%2054%20checks-brightgreen)
![ServiceNow SDK](https://img.shields.io/badge/ServiceNow%20SDK-4.15-62d84e)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178c6)
![React](https://img.shields.io/badge/React-19-61dafb)

**Physical security alarm correlation and device health, built on ServiceNow with the ServiceNow SDK (Fluent + TypeScript + React).**

Security operations centers (SOCs) receive thousands of raw alarms from access control, video and intrusion systems. Most are noise: a door held open during a delivery, one bad badge swipe. Operators stop looking, and the real event gets lost.

SN Sentinel connects those systems to ServiceNow, groups related alarms with configurable rules, links related incidents into **coordinated intrusions**, and gives operators **one actionable incident with a plain-English summary instead of dozens of raw events**. It also watches the health of every security device, because an offline camera is a blind spot.

> Sample history (12 sites, 59 devices): **~90% noise reduction** — hundreds of alarms become a few dozen incidents.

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
        ADP["Vendor adapters<br/>/ingest/{format}"]
        API["Alarm API v1<br/>/alarms (sync or async)"]
        LOG[("Ingest Log")]
        ENG["Correlation engine"]
        CFG[("Rules · Coordinated rules<br/>Maintenance windows · Sites (risk, time zone)")]
        ALM[("Alarm Events")]
        INC[("Security Incidents<br/>extends task · SLAs · P1 email")]
        PAR[("Coordinated Intrusion<br/>parent incident")]
        HEALTH["Device health<br/>(heartbeats, 5-min job)"]
        DEV[("Sites · Devices")]
        CMDB[("CMDB hardware CIs")]
        MNT[("Maintenance Tasks")]
        UI["React SOC dashboard<br/>real-time (AMB record watcher)"]
    end

    ACS & VMS & IDS -->|native events| ADP --> ENG
    ACS & VMS & IDS -->|JSON alarms| API --> ENG
    API --> LOG
    ENG --> CFG
    ENG --> ALM
    ENG -->|threshold reached| INC
    INC -->|paired types at one site| PAR
    API --> HEALTH --> DEV
    DEV -->|business rule| CMDB
    HEALTH -->|2 missed heartbeats / flapping| MNT
    UI -->|GET /dashboard| API
    INC -. record events .-> UI
```

## How correlation works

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

| Demo rule | Threshold / window | Priority | Schedule | Escalation |
|-----------|-------------------|----------|----------|------------|
| Door forced open | 1 / 5 min | P1 | any time | — |
| Door held open | 3 / 15 min | P3 | any time | P2 at 6 alarms |
| Invalid badge | 5 per reader / 10 min | P2 | any time | P1 at 10 alarms |
| Device tamper | 1 / 5 min | P2 | any time | — |
| Motion | 4 per site / 10 min | P3 | **after hours only** | P2 at 8 alarms |

| Coordinated rule | Window | Priority |
|------------------|--------|----------|
| Badge attack, then forced door | 15 min | P1 |
| Tamper, then motion | 15 min | P1 |
| Forced door, then motion | 10 min | P1 |

All rules are **records, not code**: a security manager changes them without a developer or a deployment.

## Device health

* Devices post heartbeats to `/heartbeats`. A heartbeat **older** than the last one is ignored (`stale`), so replayed or late messages cannot fake a recovery.
* Every 5 minutes a scheduled job fires an event; a **Script Action** runs the health module (Scheduled Scripts cannot import modules; Script Actions can).
* After **2 missed heartbeats** a device goes **offline** and one maintenance task opens (High priority at critical/high sites). A heartbeat brings it **online** and closes the task with a work note.
* Each device is synced to a **CMDB hardware CI** (name, ID, IP, operational status), so it is visible to impact analysis and asset processes.
* **Demo mode** (`x_2362746_sentinel.demo_mode`, on): no real devices are connected, so the health check keeps healthy devices alive. Turn it off when real devices send heartbeats.

## SOC dashboard

`x_2362746_sentinel_dashboard.do` — React, one `GET /dashboard` call (server-side `GlideAggregate`), updated in **real time** through the platform's AMB record watcher, plus a 15-second heartbeat sync.

| Area | Content |
|------|---------|
| Header | Live indicator: a moving heartbeat trace, a beacon that pulses on every 15 s sync and ripples on every real-time event, and the link state (Real-Time / Reconnecting / Polling / Connection Lost) |
| KPI tiles | Noise reduction · alarms 24 h · open incidents (critical, coordinated) · devices offline · open maintenance tasks |
| Signal vs. Noise band | Flow: received → suppressed → incidents → coordinated; suppression reasons; alarms by type; **API health** (alarms/15 min, calls/hour, latency, errors, last call) |
| Open Security Incidents | Fixed height, scrolls; coordinated parents with their children; Escalated tag; expandable summary; *View All in ServiceNow* |
| Live Alarm Feed | Fixed height, scrolls; filters for site, outcome and alarm type; suppression reason per alarm |
| Sites and Device Health | 12 sites in 4 state columns; one dot per device; risk score; offline sites highlighted |
| Demo controls (admin) | Normal day · dock door · data center attack (creates a coordinated intrusion) · device outage · recover · Load Sample History · Reset Demo |

## REST API (`/api/x_2362746_sentinel/v1/sentinel`)

| Method | Path | Role | Purpose |
|--------|------|------|---------|
| POST | `/alarms[?mode=async]` | integration / admin | 1–200 alarms. Sync: correlation result per alarm. Async: `202`, correlated in the background. |
| POST | `/ingest/{format}` | integration / admin | Native events: `access-control`, `vms`, `contact-id` (adapters convert them to alarms) |
| POST | `/heartbeats` | integration / admin | 1–500 heartbeats; recovers devices; ignores stale heartbeats |
| POST | `/health-check` | integration / admin | Runs the device health check now |
| GET | `/dashboard` | operator | All dashboard data in one call |
| POST | `/demo/outage` | admin / integration | Simulates devices that stopped sending heartbeats |
| POST | `/demo/history` | admin | Loads ~23 h of sample history through the engine |
| POST | `/demo/reset` | admin | Deletes alarms, incidents, tasks, test devices, ingest log; keeps configuration |

Every call writes a row to the **Ingest Log** (caller, counts, status, duration), which feeds the API Health panel.

<details><summary>Example payloads</summary>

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

## Platform features

| Feature | How |
|---------|-----|
| SLAs (24×7) | P1 response 15 min, P2 response 30 min, P1 resolution 4 h |
| Notification | Email to the assignment group when an incident is created as, or escalated to, P1 (includes the summary) |
| Data retention | Table Cleaner: suppressed alarms after 90 days, ingest log after 30 days |
| CMDB | Business rule + cross-scope privileges keep one `cmdb_ci_hardware` CI per device |
| Security | Roles `operator` / `admin` / `integration`; 34 table ACLs; role check in every API route; web-service-only integration user |

---

## Testing and CI/CD

| Layer | Command | Result |
|-------|---------|--------|
| Unit tests (Node.js, no instance) | `npm test` | **141 passing** — correlation rules, schedules, site risk, escalation, flapping, coordinated pairs, summaries, adapters, LLM prompt/parse, CMDB mapping, stale heartbeats, real-time watcher, sample history, dashboard helpers |
| Build | `npm run build` | Type check, Fluent validation, React bundle |
| ATF on the instance (rolled back automatically) | `npm run test:atf` | **7 tests, 54 checks** — correlation end to end, advanced correlation, device health, integrations + CMDB, REST validation, 403 without a role, operator ACLs |
| Load test | `npm run test:load -- --alarms 2000 --batch 100` | Throughput and latency (below) |

**Measured on the PDI** (batches of 100, one client): sync **~37 alarms/s** (≈2.7 s per batch, full correlation); async **~99 alarms/s** accepted (≈1 s per batch, `202`), background correlation of 300 alarms in ~15 s.

GitHub Actions runs unit tests + build on every push and pull request, and deploy + ATF on `main`, on demand and every weekday night. Failures open a GitHub issue (closed automatically on recovery) and can post to Slack or Teams. Details: [docs/CI-CD.md](docs/CI-CD.md).

---

## AI: what could be added, and the trade-offs

This project uses **no paid AI**, and **no AI at runtime by default**.

* **Why no free AI at runtime?** ServiceNow's own generative AI (Now Assist) is not available on Personal Developer Instances and needs a paid license in production. Free tiers of public LLM APIs exist, but they send security data (badge IDs, door locations, incident timelines) to a third party, and some free tiers allow the provider to use the data for training. For physical security data that is the wrong default.
* **What is used instead:** the **rule-based incident summary** (what happened / why it matters / next step), built from the data. It is free, instant, deterministic, testable, and nothing leaves the instance.
* **The hook is ready:** set `x_2362746_sentinel.ai.endpoint` (any OpenAI-compatible `/chat/completions` URL) and `x_2362746_sentinel.ai.model`, and the summary is rewritten by a model; any error keeps the rule-based text. The prompt builder and response parser are unit tested. A self-hosted model behind a MID Server would keep data inside the network at no license cost.

| AI improvement | Value | Trade-offs |
|----------------|-------|------------|
| **LLM incident summary** (rewrite the rule-based text) | More natural language; can mention context the rules do not | Cost per call; data leaves the instance (unless self-hosted / Now Assist); non-deterministic text; must never add facts (prompt forbids it, but it needs review) |
| **Now Assist skill** (`NowAssistSkillConfig` in the SDK) | Native, governed, data stays in the ServiceNow trust boundary | Paid license (Pro Plus / Enterprise Plus); not on PDIs |
| **Anomaly detection on alarm rates** (per device / site / hour) | Finds unusual patterns that fixed thresholds miss | Needs weeks of history; false positives at first; explainability for operators |
| **Predictive Intelligence: similar incidents** | "This looks like SSI0001042 last month — resolved by…" | Needs training data; limited on PDIs; model upkeep |
| **Auto-tuning of thresholds** (suggest new rule values from history) | Less manual tuning, lower noise | A human must approve every change; a bad suggestion can hide real events |
| **Natural-language search** ("forced doors at data centers this week") | Faster investigation | Must translate to safe, scoped queries; ACLs must still apply |
| **Video/vision triage** (classify motion as person / vehicle / animal) | Big noise reduction for camera alarms | Heavy compute; privacy rules for video; usually done in the VMS, not in ServiceNow |
| **AI-assisted development** (used for this project) | Faster scaffolding, tests and docs | Every change still needs review and tests (CI enforces them) |

---

## Implemented vs. documented

| Item | Status |
|------|--------|
| Coordinated intrusion, escalation, schedules, maintenance windows, flapping, site risk, merge guard, async mode | ✅ Implemented + ATF |
| Vendor adapters, ingest log, API health, stale heartbeats, CMDB sync, SLAs, P1 email, table cleaner, real-time dashboard, typed REST handlers | ✅ Implemented (+ unit / ATF tests) |
| Rule-based summary; optional LLM hook | ✅ Implemented (LLM off by default) |
| REST rate limiting | 📄 Documented: use a *Rate Limit Rule* for the `integration` role on the SN Sentinel API (left out so a misconfigured limit cannot block the demo) |
| OAuth 2.0 / mTLS for integrations | 📄 Documented: create an OAuth application (client credentials) per integration; the simulator would request a token first |
| Configurable Workspace (UI Builder) | 📄 Documented next step: list + record pages and the alarm timeline in a SOC workspace |
| On-call scheduling, domain separation, Now Assist | 📄 Need plugins or licenses not available on a PDI |

---

## Run it

Requirements: Node.js 22+, a ServiceNow instance (Australia release or later), admin access.

```powershell
npm install -g @servicenow/sdk@4.15.0
now-sdk auth --add https://<instance>.service-now.com --type basic --alias pdi
npm install
npm test
npm run build
now-sdk install --auth pdi
```

On the instance: create `sentinel.integration` (web service access only) with roles `x_2362746_sentinel.integration` + `snc_basic_auth_api_access`; give yourself `x_2362746_sentinel.admin`; set `sn_atf.runner.enabled = true` for ATF. Then open **SN Sentinel > SOC Dashboard**, click **Reset Demo** and **Load Sample History**.

```powershell
npm run sim:test-login        # checks the integration login
npm run sim:win               # demo story through the API
npm run sim:win -- health     # two devices go silent → maintenance tasks
npm run test:atf              # ATF suite (SN_INSTANCE_URL, SN_USER, SN_PASSWORD)
```

## Design decisions

* **Scoped app, built in code.** Everything is in source control and deploys with one command.
* **Logic in typed modules; pure rules separate.** Fluent declares metadata; behavior lives in `src/server/*.ts`; decisions that do not need the database are pure functions with unit tests.
* **Idempotent ingestion.** `external_event_id` de-duplication makes retries safe; stale heartbeats are ignored.
* **Suppress, don't drop.** Noise alarms are kept with a reason for audit and tuning, then purged after 90 days.
* **Configuration over code.** Thresholds, schedules, escalation, coordinated pairs and maintenance windows are records.
* **Extend `task`.** Incidents and maintenance tasks get assignment, work notes, SLAs and notifications from the platform.
* **Real-time without polling load.** The dashboard listens to record events and reloads once per burst (debounced).
