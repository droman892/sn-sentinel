# Changelog

All notable changes to SN Sentinel are recorded here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Changed

- API results: `message` is now `"success"` when an alarm creates or joins an incident (it was `null`). Suppressed, duplicate and rejected alarms keep their specific message.
- The pre-commit and pre-push hooks run gitleaks with the same rules as GitHub, so a finding stops the push.

### Fixed

- Secret Scan workflow: a fake password in a unit test was reported as a leak. It is now a reviewed exception for that one finding.

## [1.2.0] - 2026-12-18

### Added

- Live Feed changes device health now and then: one device goes silent about every 50 seconds (at most 3 offline), offline devices come back at random, and the fleet sends heartbeats every 30 seconds.
- Open Security Incidents filters: search (number or incident), priority, site and age, with a "# of #" count and Clear Filters.
- "View All" link on the Live Alarm Feed.

### Changed

- Theme button shows "Dark Mode" / "Light Mode" (text only).
- Open Security Incidents: Alarms, Steps and the expand column removed; a row opens the incident in ServiceNow, where the playbook steps are worked (Response Steps related list).
- "Open List" renamed "View All"; the footer lines under both list cards were removed.
- State names in Sites and Device Health are centered.

### Fixed

- In demo mode, all devices could go offline at the same moment when the PDI ran the 5-minute health job late. A demo outage now marks the device explicitly (Silenced), and the keep-alive revives every other device.

## [1.1.0] - 2026-12-18

### Added

- **Live Feed** demo control (button 6): sends a small batch of sample alarms every 10 seconds until clicked again. Background noise every batch, a held door (P3) and a forced door (P1) in turn, and a badge attack + forced door (coordinated intrusion) every 2 minutes; stops on the first error. Unit tested.
- Dashboard device rows carry the device type code (used by the live feed).

### Changed

- Dashboard layout: **Sites and Device Health** moved up to the second row; the Signal vs. Noise / By Alarm Type / API Health band was removed from the dashboard (the data stays in the API and the Ingest Log).
- Themes: Dark (default) and Light only; the System option was removed.

### Removed

- The Refresh button: the dashboard already updates in real time (AMB) with a 15-second sync.

## [1.0.0] - 2026-12-18

First public release.

### Added

- **Alarm ingestion**: `POST /alarms` (sync or async, 1–200 per batch, de-duplicated by `external_event_id`) and `POST /ingest/{format}` with adapters for access control, video analytics (VMS) and intrusion panels (Contact ID).
- **Correlation engine**: configurable thresholds and windows, schedules in site local time, escalation, site-risk priority, maintenance windows, flapping detection, concurrency merge guard, coordinated-intrusion parents, rule-based 3-line summaries.
- **Response playbooks**: SOP checklists per incident type copied onto every new incident; per-step audit (who, when, note), skip-with-reason, progress roll-up, Acknowledged At and mean time to acknowledge (MTTA); `POST /incidents/{incident}/steps/{step}`; dashboard checklist; 7 baseline SOPs.
- **Webhook security**: HMAC-SHA256 signatures with a replay window on `/ingest/{format}`; policy `off` / `optional` / `required`; refusals logged; secret kept out of source control.
- **Device health**: heartbeats with stale protection, 5-minute health check, maintenance tasks, recovery, CMDB hardware CI sync, demo mode.
- **SOC dashboard** (React): real-time updates through AMB with a 15 s heartbeat sync and live indicator, KPI tiles, Signal-vs-Noise band, incidents with coordinated grouping, live alarm feed with filters, site health, demo controls.
- **Themes and accessibility**: Dark / Light / System themes; WCAG 2.1 AA contrast in both themes (tested); skip link, keyboard access, screen-reader labels, reduced motion.
- **Platform**: roles and 42 ACLs, SLAs, P1 email, table cleaners, ingest log and API health.
- **Testing**: 235 unit + contract tests with coverage gates (lines 90 %, functions 85 %, branches 80 %); 9 ATF tests; post-deploy smoke test against the live instance; load test.
- **Delivery**: GitHub Actions CI, deploy + ATF + smoke, release workflow, failure notifications.
- **Secret protection**: pre-commit hook, project secret scanner, gitleaks over full history, GitHub secret scanning and push protection.
- **Docs**: README with architecture, sequence and data-model diagrams; 11 ADRs; demo script; CI/CD, release, webhook-security and security guides.

### Fixed

- Signed webhook requests were refused because the platform request body is a read-once stream; handlers now read the body once (found by the post-deploy smoke test).

[Unreleased]: https://github.com/droman892/sn-sentinel/compare/v1.2.0...HEAD
[1.2.0]: https://github.com/droman892/sn-sentinel/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/droman892/sn-sentinel/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/droman892/sn-sentinel/releases/tag/v1.0.0
