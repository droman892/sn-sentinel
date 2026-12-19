import { gs } from '@servicenow/glide'
import { RestRequest, header } from '../api/types.ts'
import { verifySignature, VerifyResult, SIGNATURE_HEADER, TIMESTAMP_HEADER, DEFAULT_WINDOW_SECONDS } from './hmac.ts'

export const MODE_PROPERTY = 'x_2362746_sentinel.webhook.signature_mode'
export const SECRET_PROPERTY = 'x_2362746_sentinel.webhook.secret'
export const WINDOW_PROPERTY = 'x_2362746_sentinel.webhook.replay_window_seconds'

/**
 * Checks the HMAC signature of a webhook request against the instance configuration.
 * The secret is NOT part of the app source: an admin creates the property on each instance
 * (see docs/WEBHOOK-SECURITY.md), so the public repository never holds it.
 */
export function checkWebhookSignature(request: RestRequest, rawBody: string): VerifyResult {
    const windowSeconds = parseInt(gs.getProperty(WINDOW_PROPERTY, String(DEFAULT_WINDOW_SECONDS)), 10) || DEFAULT_WINDOW_SECONDS
    return verifySignature({
        mode: gs.getProperty(MODE_PROPERTY, 'optional'),
        secret: gs.getProperty(SECRET_PROPERTY, ''),
        signature: header(request, SIGNATURE_HEADER),
        timestamp: header(request, TIMESTAMP_HEADER),
        body: rawBody,
        nowSeconds: Math.floor(new Date().getTime() / 1000),
        windowSeconds: windowSeconds,
    })
}
