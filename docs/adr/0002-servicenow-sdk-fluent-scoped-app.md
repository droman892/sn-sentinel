# 0002. Build a scoped app in code with the ServiceNow SDK (Fluent)

* Status: Accepted
* Date: 2026-12-18

## Context

The app must be reviewable on GitHub, testable in CI and installable on any instance with one command. Studio / update sets keep the source of truth on an instance and are hard to diff and review.

## Decision

Build a **scoped application** (`x_2362746_sentinel`) with **ServiceNow SDK 4.15**: metadata in Fluent (`*.now.ts`), behavior in TypeScript server modules (`src/server`), the dashboard as a React UI page. `now-sdk install` deploys; GitHub Actions builds and deploys.

## Consequences

* Everything (tables, ACLs, REST API, business rules, ATF tests, SLAs, properties) is in source control and reviewed in pull requests.
* Type checking catches mistakes before an instance sees them.
* SDK rules must be followed: no string concatenation in Fluent values, `Now.ID` keys stay stable, Scheduled Scripts cannot import modules (we use event → Script Action), module imports need the `.ts` extension.
* The module path contains the app version (`…/sn-sentinel/1.0.0/…`); ATF scripts look modules up in `sys_module` (newest first) so tests survive version changes.

## Alternatives considered

* **Studio + update sets** — familiar, but no real code review, no CI build.
* **Global-scope scripts** — no isolation, no clean uninstall, harder security review.
