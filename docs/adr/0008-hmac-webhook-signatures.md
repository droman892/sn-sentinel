# 0008. HMAC-SHA256 webhook signatures with a replay window

* Status: Accepted
* Date: 2026-12-18

## Context

Vendor systems post events to `/ingest/{format}` with Basic auth. Basic auth proves the caller; it does not prove the body was unchanged, and a captured request could be replayed.

## Decision

Senders sign `timestamp + "." + raw body` with HMAC-SHA256 and a shared secret (`X-Sentinel-Timestamp`, `X-Sentinel-Signature: sha256=…`). The instance recomputes it, compares in constant time and refuses timestamps outside a window (300 s). Policy property: `off` / `optional` (default) / `required`. The secret is an instance property that is **not** in source control.

* SHA-256/HMAC are implemented in pure TypeScript ([0003](0003-pure-rule-modules.md)) so the same code is unit tested against `node:crypto` and RFC 4231 and runs on the instance.
* The body is read **once** and the same string is verified and parsed (the platform's `request.body.dataString` is a read-once stream).

## Consequences

* Tampered, wrong-key and stale requests get `401` and an Ingest Log row.
* `optional` keeps existing unsigned senders working during rollout; production should switch to `required`.
* A shared secret must be rotated on both sides (procedure in docs/WEBHOOK-SECURITY.md).
* Applied to the machine-to-machine `/ingest/{format}` route; `/alarms` is also used by the dashboard session and keeps role + session auth.

## Alternatives considered

* **GlideCertificateEncryption.generateMac** — platform API, but not testable in Node and needs Base64 key handling.
* **OAuth 2.0 client credentials only** — better identity, no body integrity; planned as the next step alongside HMAC.
* **mTLS** — strongest, needs certificate management per vendor; out of scope for a PDI.
