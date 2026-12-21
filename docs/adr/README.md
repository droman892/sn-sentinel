# Architecture Decision Records

An ADR records one significant decision: the context, the decision, its consequences and the options that were rejected.
ADRs are immutable once accepted; a later ADR supersedes an earlier one instead of editing it.

| # | Title | Status |
|---|-------|--------|
| [0001](0001-record-architecture-decisions.md) | Record architecture decisions | Accepted |
| [0002](0002-servicenow-sdk-fluent-scoped-app.md) | Build a scoped app in code with the ServiceNow SDK (Fluent) | Accepted |
| [0003](0003-pure-rule-modules.md) | Keep decisions in pure modules, Glide access at the edges | Accepted |
| [0004](0004-suppress-dont-drop.md) | Suppress noise with a reason instead of dropping it | Accepted |
| [0005](0005-async-correlation-via-events.md) | Async correlation through events and Script Actions | Accepted |
| [0006](0006-real-time-amb-with-heartbeat-sync.md) | Real-time dashboard with AMB plus a 15 s heartbeat sync | Accepted |
| [0007](0007-rule-based-summaries-no-paid-ai.md) | Rule-based summaries; AI as an optional, off-by-default hook | Accepted |
| [0008](0008-hmac-webhook-signatures.md) | HMAC-SHA256 webhook signatures with a replay window | Accepted |
| [0009](0009-test-layers-and-post-deploy-smoke.md) | Six test layers, including a post-deploy smoke test | Accepted |
| [0010](0010-playbooks-as-records.md) | Response playbooks as editable records with per-step audit | Accepted |
| [0011](0011-secrets-never-in-the-repo.md) | Secrets never in the repository: four layers of protection | Accepted |
| [0012](0012-oauth-client-credentials-for-integrations.md) | OAuth 2.0 client credentials for integrations | Accepted |

Template: copy [0001](0001-record-architecture-decisions.md) and keep the same headings.
