/**
 * Authorization for scripts that act as the integration system (simulator, load test).
 *
 *   OAuth 2.0 client credentials (preferred): set SN_CLIENT_ID and SN_CLIENT_SECRET.
 *     The script asks POST /oauth_token.do for a short-lived access token and sends "Authorization: Bearer <token>".
 *     The OAuth client (System OAuth > Application Registry) acts as its "OAuth Application User" (sentinel.integration),
 *     so the API role checks do not change. See docs/OAUTH.md.
 *   Basic auth (fallback): set SN_USER and SN_PASSWORD.
 *
 * No dependencies, so the unit tests can import it with a fake fetch.
 */

/** Requests an access token with the client credentials grant. Returns { token, expiresIn } (seconds). */
export async function fetchOAuthToken(instance, clientId, clientSecret, fetchImpl = fetch) {
    const body = new URLSearchParams({ grant_type: 'client_credentials', client_id: clientId, client_secret: clientSecret })
    const res = await fetchImpl(String(instance).replace(/\/$/, '') + '/oauth_token.do', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
        body: body.toString(),
    })
    const json = await res.json().catch(() => ({}))
    if (!res.ok || !json.access_token) {
        const why = json.error_description || json.error || 'no access_token in the response'
        throw new Error(`OAuth token request failed (HTTP ${res.status}): ${why}. Check SN_CLIENT_ID / SN_CLIENT_SECRET and that the client credentials grant is enabled (docs/OAUTH.md).`)
    }
    return { token: json.access_token, expiresIn: Number(json.expires_in) || 1800 }
}

export function basicHeader(user, password) {
    return 'Basic ' + Buffer.from(`${user}:${password}`).toString('base64')
}

/** True when the environment selects OAuth (both client values present). */
export function usesOAuth(env = process.env) {
    return !!(env.SN_CLIENT_ID && env.SN_CLIENT_SECRET)
}

/**
 * Returns { header, mode, who } for the integration caller.
 * getPassword is only called for Basic auth when SN_PASSWORD is not set.
 */
export async function integrationAuth(instance, env = process.env, getPassword = async () => '', fetchImpl = fetch) {
    if (usesOAuth(env)) {
        const { token } = await fetchOAuthToken(instance, env.SN_CLIENT_ID.trim(), env.SN_CLIENT_SECRET.trim(), fetchImpl)
        return { header: 'Bearer ' + token, mode: 'oauth', who: 'OAuth client ' + env.SN_CLIENT_ID.trim().slice(0, 8) + '…' }
    }
    if (!env.SN_USER) throw new Error('No credentials: set SN_CLIENT_ID + SN_CLIENT_SECRET (OAuth) or SN_USER + SN_PASSWORD (Basic).')
    const password = env.SN_PASSWORD ? env.SN_PASSWORD.replace(/[\r\n]+/g, '').trim() : await getPassword()
    return { header: basicHeader(env.SN_USER, password), mode: 'basic', who: env.SN_USER }
}
