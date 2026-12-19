# SN Sentinel — 5-Minute Demo Script

## Before the call (10 minutes before)

1. Sign in to `https://dev530340.service-now.com` as `admin`. (PDIs sleep. Wake it early.)
2. Open **SN Sentinel > SOC Dashboard**.
3. Scroll to **Demo Controls**. Click **Reset Demo** and confirm.
4. Click **Load Sample History** (about 10 seconds). The dashboard fills with ~23 hours of alarms, incidents and 3 offline devices.
5. Keep a second tab open on **SN Sentinel > Correlation Rules**.
6. Optional: open VS Code on the `SN Sentinel` folder (for the code part).

---

## 0:00 — The problem (30 seconds)

> "A SOC gets thousands of alarms a day from access control, video and intrusion systems. Most of them are noise — a door held open during a delivery, a bad badge swipe. Operators get alarm fatigue, and the real event gets lost. SN Sentinel connects those systems to ServiceNow and turns raw alarms into a few actionable incidents."

## 0:30 — Normal day (45 seconds)

Click **1. Normal day (noise)**.

> "12 alarms just came in through the integration API: doors held open, single bad swipes, motion on a camera. Every one is below its rule's threshold, so all 12 are **suppressed**. Operators see nothing. The alarms are still stored for audit."

Point at: the alarm feed (grey **NOISE** chips). Use the feed filters: Outcome = Noise.

## 1:15 — Dock door (45 seconds)

Click **2. Dock door held open**.

> "The Charlotte dock door was held open three times in 15 minutes. The rule says three in fifteen is a pattern, so SN Sentinel opens **one** incident, assigned to the SOC group, and links all the alarms to it."

Click the new incident row → show the **Alarm Events** related list and the **Correlation** section. Come back.

## 2:00 — Data center attack (60 seconds)

Click **3. Data center attack**.

> "Now something real. Six bad badge swipes on the data center mantrap in two minutes, then the server hall door is forced. Each part becomes an incident — and because a badge attack followed by a forced door at the same site matches a *coordinated rule*, SN Sentinel links them under one **P1 Coordinated Intrusion**. The data center has a risk score of 85, so the badge incident was also raised one priority level, and the incident says why."

Click the ▸ arrow on the Coordinated row → read the 3-line summary (what happened, why it matters, next step).

Point at the KPI tile: **noise reduction ~90%** — hundreds of alarms, a few dozen incidents.

## 2:45 — Response playbook (45 seconds)

* In **Open Security Incidents**, point at the amber **0/5** pill: *"Nobody has acknowledged this one yet."*
* Expand the coordinated intrusion (▸). *"Every incident gets its SOP as a checklist."* Tick step 1. The pill becomes **1/6**, and **Avg. Time to Acknowledge** updates.
* Click **Skip…** on a step: *"Skipping needs a reason, because an auditor will ask."*
* Open the incident in ServiceNow: the **Response Steps** related list shows who did each step and when; the work notes have the audit trail.
* *"The SOC lead edits the SOP as a record. No developer, no deployment."*

## 3:00 — Rules are configuration (30 seconds)

Switch to the **Correlation Rules** tab. Open "Invalid badge", then **Coordinated Rules**, then **Maintenance Windows**.

> "Thresholds, schedules, escalation, coordinated pairs and maintenance windows are records, not code. A security manager tunes them without a developer or a deployment. Motion only counts after hours, in each site's local time."

## 3:30 — Device health (45 seconds)

Back on the dashboard. Click **4. Device outage**.

> "Every device sends a heartbeat. Two devices stopped — the perimeter fence sensor and a yard camera. After two missed heartbeats they go **offline**, the site card turns red, and a maintenance task opens. The data center task is High priority because that site is critical. An offline sensor is a blind spot."

Click **5. Devices recover**.

> "The devices are back. They go green, and their tasks close automatically with a work note. Nobody has to chase them."

## 4:15 — How it is built (45 seconds)

* *"Vendor webhooks are signed with HMAC-SHA256 and a replay window; a changed body or an old request gets a 401."* (Optional: `npm run sim:win -- webhook`.)
* *"Six test layers. The live smoke test found a platform bug on the first deploy that no mock test could see."*
* Theme toggle (top right): Dark → Light. *"Both themes pass WCAG AA contrast in CI."*


> "It is a scoped app built entirely with the ServiceNow SDK: Fluent for the metadata, TypeScript modules for the logic, React for this dashboard — updated in real time through the platform's record watcher. One command builds and deploys it; 141 unit tests and an ATF suite run in GitHub Actions. Some choices:
> - The ingestion is **idempotent** — the same event ID is processed once, so integrations can retry safely.
> - Incidents and tasks **extend task**, so assignment, work notes and SLAs come from the platform.
> - Scheduled scripts cannot import modules, so a job fires an event and a **Script Action** runs the typed code.
> - The dashboard makes **one** API call; the counting happens on the server with GlideAggregate."

## Optional — Live Feed (any time)

Click **6. Start Live Feed**. While you talk, a batch arrives every 10 seconds: noise is suppressed, a new incident appears about every 20 seconds, and a coordinated intrusion appears every 2 minutes. Click **Stop Live Feed** when you are done.

## 5:00 — Close

> "Next steps for production: OAuth for the integrations, a rate limit per integration, a SOC workspace in UI Builder, and — with the customer's approval — an AI rewrite of the summary through Now Assist or a self-hosted model, so the data stays inside their trust boundary."

---

## If something goes wrong

| Problem | Fix |
|---------|-----|
| Dashboard shows "Loading…" for a long time | The PDI is waking up. Refresh after 30 seconds. |
| Numbers differ from the script | You clicked a scenario twice within 15 minutes. Click **Reset demo** and start again. |
| A button shows ✖ HTTP 403 | Your user does not have `x_2362746_sentinel.admin`. |
| Simulator (PowerShell) shows 401 | Run `npm run sim:test-login`. The user needs `snc_basic_auth_api_access`. |

## Likely questions

* **Why not Event Management?** Event Management is built for IT monitoring and licensed per node. This is a lightweight, physical-security-specific model with site and device context. In a customer that already owns ITOM, the alarm table could be fed from `em_event`.
* **How does it scale?** Batches up to 200 alarms per call; correlation queries use indexed fields (`correlation_key`, `external_event_id`). For very high volume, move correlation to an async queue (Script Action or Flow) and return 202.
* **Security?** Separate integration role, web-service-only machine user, role checks in every route, table ACLs, admin-only reset.
* **Testing?** 69 unit tests (Node.js) for the pure rules, and an ATF suite on the instance (5 tests, 32 checks) for the engine, device health, APIs, role checks and ACLs. GitHub Actions runs both: unit tests on every push, deploy + ATF on main and every weekday night. Failures open a GitHub issue.
