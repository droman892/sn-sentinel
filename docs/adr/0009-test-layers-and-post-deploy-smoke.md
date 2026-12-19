# 0009. Six test layers, including a post-deploy smoke test

* Status: Accepted
* Date: 2026-12-18

## Context

Unit tests are fast but use no platform; ATF runs on the platform but calls handlers with mock requests. Neither exercises real HTTP, authentication, ACLs and routing.

## Decision

| Layer | Purpose |
|-------|---------|
| Unit | pure rules, every push |
| Contract | vendor fixtures → alarm schema; client interfaces ↔ `/dashboard` JSON schema |
| Coverage gate | lines 90 / functions 85 / branches 80 % on pure modules |
| Build | types + Fluent validation |
| ATF | server behavior on the instance, rolled back |
| **Post-deploy smoke** | read-only live HTTP checks after each deploy, against the same JSON schema |

ATF **UI** tests were not added: they need a Client Test Runner browser session, which a headless CI run does not have. The smoke test covers the API the UI uses; the UI itself is covered by type checks, the contract test and manual review.

## Consequences

* On the first deploy the smoke test found a bug no other layer could: `request.body.dataString` is read-once on the instance, so the signature check emptied the body before the parser. Fixed by reading the body once; ATF mocks now model a read-once body.
* The smoke test needs credentials (GitHub secrets in CI, `SN_AUTH_ALIAS` locally) and creates no records.

## Alternatives considered

* **Playwright E2E against the instance** — real UI coverage, but brittle login flows and slow; revisit with a Workspace UI.
* **ATF UI steps with a scheduled client runner** — needs an always-open browser.
