# OAuth 2.0 for integrations (client credentials)

Physical security systems call the SN Sentinel API as a **machine**, not as a person. They use the OAuth 2.0 **client credentials** grant: the system trades a client ID and client secret for a short-lived access token, then sends `Authorization: Bearer <token>`.

Basic auth still works as a fallback (and for CI), but it sends a long-lived password on every request.

| | Basic auth | OAuth 2.0 client credentials |
|---|---|---|
| On every request | User name + password | Access token (30 minutes) |
| Stolen value is useful for | Until the password changes | Until the token expires |
| Revoke one vendor | Change a password that may be shared | Deactivate that vendor's OAuth client |
| App code change | — | None: ServiceNow authenticates before the scripted REST API runs |

The HMAC webhook signature ([WEBHOOK-SECURITY.md](WEBHOOK-SECURITY.md)) stays: OAuth proves **who** calls, HMAC proves the **body** was not changed and is fresh.

## How it works

```mermaid
sequenceDiagram
    participant V as Vendor system
    participant T as /oauth_token.do
    participant API as /api/x_2362746_sentinel/v1/sentinel/ingest/{format}
    V->>T: grant_type=client_credentials, client_id, client_secret
    T-->>V: access_token (expires_in 1800)
    V->>API: Authorization: Bearer <token> + X-Sentinel-Timestamp + X-Sentinel-Signature
    API->>API: token → OAuth Application User (sentinel.integration) · role check · HMAC check
    API-->>V: 200 { summary, results }
```

The OAuth client acts as its **OAuth Application User** (`sentinel.integration`), so the API's role checks (`x_2362746_sentinel.integration`) do not change.

## Instance setup (once per instance)

These are instance settings, not app metadata: the client secret must never be in source control.

1. **Allow the grant.** System property (global) `glide.oauth.inbound.client.credential.grant_type.enabled` = `true`.
2. **Create the OAuth client.** *System OAuth > Application Registry > New > Create an OAuth API endpoint for external clients*:
   - Name: `SN Sentinel Integration`
   - Default Grant type: `Client Credentials`
   - OAuth Application User: `sentinel.integration`
   - Access Token Lifespan: `1800` seconds
   - Save. ServiceNow generates the **Client ID** and **Client Secret**. Open the record to copy them.
3. Give each vendor its **own** OAuth client (same user or a separate integration user), so one vendor can be revoked without touching the others.

## Get a token (any HTTP client)

```http
POST https://<instance>.service-now.com/oauth_token.do
Content-Type: application/x-www-form-urlencoded

grant_type=client_credentials&client_id=<client id>&client_secret=<client secret>
```

Response: `{ "access_token": "…", "token_type": "Bearer", "expires_in": 1799, "scope": "useraccount" }`. Get a new token before it expires; there is no refresh token for this grant.

## Use it in this repository

| Tool | How |
|---|---|
| Simulator | `npm run sim:oauth` (Windows credential dialog: user name = client ID, password = client secret) or set `SN_CLIENT_ID` + `SN_CLIENT_SECRET` and run `npm run sim` |
| Login check | `npm run sim:test-oauth` |
| Load test | `SN_CLIENT_ID` + `SN_CLIENT_SECRET` + `SN_INSTANCE_URL`, then `npm run test:load` |
| Postman | Authorization → **OAuth 2.0**, Grant type **Client Credentials**, Access Token URL `{{sn_base_url}}/oauth_token.do`, Client ID `{{sn_client_id}}`, Client Secret `{{sn_client_secret}}`, Client Authentication **Send client credentials in body** → **Get New Access Token** → **Use Token** |

The shared helper is `scripts/lib/auth.mjs` (unit tested in `test/unit/oauth.test.mts`). It uses OAuth when both client values are set and Basic auth otherwise.

## Troubleshooting

| Symptom | Check |
|---|---|
| Token request `401` / `access_denied` | Client ID or secret; the OAuth client is active; the grant property is `true` |
| Token OK, API `401` | The token expired (30 min) or the header is not `Bearer <token>` |
| Token OK, API `403` | The OAuth Application User lacks `x_2362746_sentinel.integration` |
| API `401` with a JSON reason | HMAC signature problem, not OAuth ([WEBHOOK-SECURITY.md](WEBHOOK-SECURITY.md)) |

## Next step: mTLS

Mutual TLS proves the client with a certificate during the TLS handshake, so no secret travels at all. It needs per-vendor certificate management and is the option for customers that require it. The API code does not change for mTLS either.
