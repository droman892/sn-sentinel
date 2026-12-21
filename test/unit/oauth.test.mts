import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
// @ts-ignore - plain .mjs helper shared by the simulator and the load test
import { fetchOAuthToken, integrationAuth, usesOAuth, basicHeader } from '../../scripts/lib/auth.mjs'

type Call = { url: string; init: { method: string; headers: Record<string, string>; body: string } }
function fakeFetch(status: number, json: object, calls: Call[] = []) {
    return async (url: string, init: Call['init']) => {
        calls.push({ url, init })
        return { ok: status >= 200 && status < 300, status, json: async () => json }
    }
}
const INSTANCE = 'https://example.service-now.com/'

describe('OAuth 2.0 client credentials (scripts/lib/auth.mjs)', () => {
    test('requests /oauth_token.do with the client credentials grant as a form body', async () => {
        const calls: Call[] = []
        const t = await fetchOAuthToken(INSTANCE, 'cid', 'csecret', fakeFetch(200, { access_token: 'tok', expires_in: 1799 }, calls))
        assert.deepEqual(t, { token: 'tok', expiresIn: 1799 })
        assert.equal(calls[0].url, 'https://example.service-now.com/oauth_token.do')
        assert.equal(calls[0].init.method, 'POST')
        assert.equal(calls[0].init.headers['Content-Type'], 'application/x-www-form-urlencoded')
        const form = new URLSearchParams(calls[0].init.body)
        assert.equal(form.get('grant_type'), 'client_credentials')
        assert.equal(form.get('client_id'), 'cid')
        assert.equal(form.get('client_secret'), 'csecret')
    })
    test('a refused token request throws a clear error without the secret', async () => {
        await assert.rejects(
            fetchOAuthToken(INSTANCE, 'cid', 'super-secret-value', fakeFetch(401, { error: 'access_denied', error_description: 'access_denied' })),
            (e: Error) => /HTTP 401/.test(e.message) && /access_denied/.test(e.message) && !e.message.includes('super-secret-value'),
        )
    })
    test('a 200 without access_token is an error', async () => {
        await assert.rejects(fetchOAuthToken(INSTANCE, 'a', 'b', fakeFetch(200, {})), /no access_token/)
    })
    test('integrationAuth prefers OAuth when both client values are set', async () => {
        const env = { SN_CLIENT_ID: 'abcdef1234567890', SN_CLIENT_SECRET: 's', SN_USER: 'u', SN_PASSWORD: 'p' }
        const a = await integrationAuth(INSTANCE, env, async () => 'unused', fakeFetch(200, { access_token: 'tok' }))
        assert.equal(a.mode, 'oauth')
        assert.equal(a.header, 'Bearer tok')
        assert.ok(!a.who.includes('abcdef1234567890'), 'only a prefix of the client ID is shown')
    })
    test('integrationAuth falls back to Basic auth', async () => {
        const a = await integrationAuth(INSTANCE, { SN_USER: 'sentinel.integration', SN_PASSWORD: 'pw\r\n' })
        assert.equal(a.mode, 'basic')
        assert.equal(a.header, basicHeader('sentinel.integration', 'pw'))
    })
    test('integrationAuth asks for the password only when SN_PASSWORD is missing', async () => {
        let asked = 0
        const a = await integrationAuth(INSTANCE, { SN_USER: 'u' }, async () => { asked++; return 'typed' })
        assert.equal(asked, 1)
        assert.equal(a.header, basicHeader('u', 'typed'))
    })
    test('no credentials at all is an error', async () => {
        await assert.rejects(integrationAuth(INSTANCE, {}), /No credentials/)
    })
    test('usesOAuth needs both client values', () => {
        assert.equal(usesOAuth({ SN_CLIENT_ID: 'x' }), false)
        assert.equal(usesOAuth({ SN_CLIENT_ID: 'x', SN_CLIENT_SECRET: 'y' }), true)
    })
})
