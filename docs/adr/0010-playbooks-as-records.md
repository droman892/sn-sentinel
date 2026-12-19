# 0010. Response playbooks as editable records with per-step audit

* Status: Accepted
* Date: 2026-12-18

## Context

After correlation, operators need a consistent response, and auditors need to see who did what and when. SOPs change often and are owned by the SOC lead, not developers.

## Decision

* `Response Playbook` records: one per incident type, steps one per line, lowest *Order* wins.
* An after-insert business rule copies the steps to `Response Step` records on each new incident (a snapshot: later SOP edits do not change open incidents).
* Business rules on the step table stamp *Completed By* / *Completed At*, roll progress up to the incident, set **Acknowledged At** on the first handled step (MTTA), and write a work note. Skips need a reason; closed incidents are locked.

## Consequences

* SOP changes need no deployment; every step is auditable in the activity stream.
* The logic is in business rules, so the dashboard, the list view and the REST API behave the same.
* Text steps are simple but not branching; complex automation belongs in Flow Designer ([Roadmap](../../README.md#roadmap)).

## Alternatives considered

* **Flow Designer with approval steps** — powerful, but heavy for a checklist and harder to show in a dashboard.
* **Steps as JSON on the incident** — no per-step ACLs, audit or list reporting.
* **ServiceNow Security Incident Response playbooks** — needs the SIR plugin and license.
