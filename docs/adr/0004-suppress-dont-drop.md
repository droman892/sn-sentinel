# 0004. Suppress noise with a reason instead of dropping it

* Status: Accepted
* Date: 2026-12-18

## Context

Most alarms are noise. Dropping them would keep tables small, but a security manager must be able to prove why an alarm did not become an incident, and tune rules from real data.

## Decision

Every alarm is stored. Noise is marked `suppressed` with a **reason** (`below_threshold`, `outside_schedule`, `maintenance_window`, `flapping`). A Table Cleaner purges suppressed alarms after 90 days.

## Consequences

* Full audit trail; the dashboard shows *why* noise was suppressed; rules can be tuned from history.
* Storage grows with alarm volume (bounded by the 90-day cleaner).

## Alternatives considered

* **Drop at the edge** — no audit, no tuning data.
* **Keep forever** — unbounded growth, no value after the tuning window.
