# 0012. OAuth 2.0 client credentials for integrations

* Status: Accepted
* Date: 2026-12-20

## Context

Integrations called the API with Basic auth: a long-lived password on every request, shared by every vendor that uses `sentinel.integration`. ServiceNow also restricts Basic auth to users with `snc_basic_auth_api_access`.

## Decision

Integrations use the OAuth 2.0 **client credentials** grant. Each vendor gets an OAuth client (*Application Registry*) whose **OAuth Application User** is the integration user. The vendor trades the client ID and secret for a 30-minute access token at `/oauth_token.do` and sends `Authorization: Bearer <token>`.

* Instance configuration only (system property + Application Registry record); the client secret is never in source control ([0011](0011-secrets-never-in-the-repo.md)).
* No API code changes: the platform authenticates before the scripted REST API runs, and the role checks stay.
* HMAC signatures ([0008](0008-hmac-webhook-signatures.md)) stay as the body-integrity and replay layer.
* Scripts share `scripts/lib/auth.mjs`: OAuth when `SN_CLIENT_ID` + `SN_CLIENT_SECRET` are set, Basic auth otherwise.

## Consequences

* A stolen token is useful for at most 30 minutes; one vendor can be revoked by deactivating its OAuth client.
* Senders must request and renew tokens (most integration platforms do this natively; Postman has it built in).
* Basic auth stays as a fallback for CI and the SDK CLI, until those move to OAuth too.

## Alternatives considered

* **Keep Basic auth** — simplest, but long-lived shared passwords and platform restrictions.
* **mTLS** — strongest (no secret on the wire), but per-vendor certificate management; documented as the next step.
* **JWT bearer grant** — avoids a shared secret by signing with a private key; more setup per vendor for little gain over client credentials in this scope.
