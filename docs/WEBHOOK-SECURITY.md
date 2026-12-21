# Webhook security

`POST /api/x_2362746_sentinel/v1/sentinel/ingest/{format}` receives events from security systems. Three layers protect it:

| Layer | Proves |
|-------|--------|
| Basic auth + `x_2362746_sentinel.integration` role | **who** is calling |
| HMAC-SHA256 signature | the body was **not changed** and comes from a holder of the shared secret |
| Replay window (timestamp inside the signature) | the request is **fresh** |

## Signing (sender side)

```
X-Sentinel-Timestamp: <unix seconds>
X-Sentinel-Signature: sha256=<hex HMAC-SHA256(secret, timestamp + "." + raw body)>
```

Sign the **exact bytes** you send. Re-serializing JSON after signing breaks the signature.

```js
import { createHmac } from 'node:crypto'
const body = JSON.stringify(events)
const ts = Math.floor(Date.now() / 1000)
const signature = 'sha256=' + createHmac('sha256', process.env.SN_WEBHOOK_SECRET).update(`${ts}.${body}`).digest('hex')
```

```powershell
$ts = [DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
$hmac = [System.Security.Cryptography.HMACSHA256]::new([Text.Encoding]::UTF8.GetBytes($env:SN_WEBHOOK_SECRET))
$sig = 'sha256=' + -join ($hmac.ComputeHash([Text.Encoding]::UTF8.GetBytes("$ts.$body")) | ForEach-Object { $_.ToString('x2') })
```

`npm run sim -- webhook` sends signed sample events when `SN_WEBHOOK_SECRET` is set.

## Configuration (instance side)

| Property | Default | |
|----------|---------|---|
| `x_2362746_sentinel.webhook.signature_mode` | `required` | `off` = no check · `optional` = check when a signature is present · `required` = every request must be signed and fresh |
| `x_2362746_sentinel.webhook.replay_window_seconds` | `300` | allowed clock difference |
| `x_2362746_sentinel.webhook.secret` | — | the shared secret; **never in source control** |

Every deploy sets `required`. Set `optional` by hand only while you move an unsigned sender to signing, then set `required` again (the next deploy also does this).
The mode and window are defined in the app source and return to their defaults on each install; the secret is not part of the app and is kept.

### Set up the secret

The secret is a **private, admin-only** system property in the app scope. Create it once per instance:

1. In the application picker, select **SN Sentinel**.
2. **System Properties › New** (`sys_properties.do`): Suffix `webhook.secret` (the name becomes `x_2362746_sentinel.webhook.secret`), Type `string`, Value = a random value of at least 32 bytes (for example `openssl rand -hex 32`), Read roles and Write roles `x_2362746_sentinel.admin`, Private = true.
3. Give the same value to each sender (and to GitHub as the `SN_WEBHOOK_SECRET` secret if CI should run the signed smoke checks).

### Rotate the secret

1. Generate a new value. 2. Set `signature_mode` to `optional` so unsigned senders are not blocked during the change. 3. Update the property and every sender. 4. Confirm signed calls succeed (Ingest Log, smoke test). 5. Set `required` again.

## Responses

| Case | Status | Ingest Log |
|------|--------|-----------|
| Valid signature (or unsigned in `optional`) | normal processing (`200` / `202` / `400` for invalid events) | normal row |
| Missing signature in `required` | `401` | `401` row |
| Wrong key or changed body | `401` "signature does not match" | `401` row |
| Timestamp outside the window | `401` "replay window" | `401` row |
| Signed request but no secret configured | `401` | `401` row |

## Caller identity: OAuth 2.0

Integrations authenticate with OAuth 2.0 client credentials (short-lived tokens, per-vendor revocation, no long-lived password); see [OAUTH.md](OAUTH.md). HMAC stays as the body-integrity layer on top. mTLS is the strongest option where vendors support client certificates.
