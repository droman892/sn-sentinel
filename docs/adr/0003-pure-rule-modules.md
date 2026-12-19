# 0003. Keep decisions in pure modules, Glide access at the edges

* Status: Accepted
* Date: 2026-12-18

## Context

Correlation, escalation, schedules, adapters, signatures and playbook logic are the core of the product. Glide APIs only exist on an instance, so logic mixed with `GlideRecord` can only be tested on an instance, slowly.

## Decision

Split every feature into:

* **pure modules** (`rules.ts`, `adapters.ts`, `hmac.ts`, `playbooks/rules.ts`, …) — no Glide imports; unit tested in Node in about a second;
* **edge modules** (`engine.ts`, `playbooks.ts`, API handlers) — read and write records and call the pure functions; covered by ATF and the smoke test.

## Consequences

* 235 unit + contract tests run on every push without an instance; a coverage gate (lines ≥ 90 %) applies to the pure modules.
* The same code runs in Node and on the instance, so pure code avoids APIs Rhino lacks (for example `TextEncoder`; SHA-256 is implemented in plain TypeScript).
* Edge modules stay thin, but they still need instance tests: the read-once request body ([0009](0009-test-layers-and-post-deploy-smoke.md)) was an edge problem no unit test could see.

## Alternatives considered

* **Mock Glide in Node** — large surface, mocks drift from platform behavior.
* **Only ATF** — slow feedback, needs an instance for every change.
