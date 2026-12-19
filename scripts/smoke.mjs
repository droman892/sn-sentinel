#!/usr/bin/env node
/**
 * Post-deploy smoke test: calls the LIVE instance the way a client does (real HTTP, real auth, real ACLs)
 * and checks the responses against the same contracts the unit tests use. Read-only: it creates no records.
 *
 * Instance:  SN_INSTANCE_URL (or SN_SDK_INSTANCE_URL)
 * Auth, one of:
 *   SN_USER + SN_PASSWORD (or SN_SDK_USER + SN_SDK_USER_PWD)  - Basic auth (CI)
 *   SN_AUTH_ALIAS=<now-sdk alias>                              - reuses a now-sdk login (local), nothing is printed
 * Optional:  SN_WEBHOOK_SECRET  - also checks signed webhook requests
 */
import { execSync } from 'node:child_process'
import { readFileSync, appendFileSync } from 'node:fs'
import { createHmac } from 'node:crypto'
import { validate } from './lib/schema.mjs'

const BASE_URL = (process.env.SN_INSTANCE_URL || process.env.SN_SDK_INSTANCE_URL || '').replace(/\/$/, '')
const API = '/api/x_2362746_sentinel/v1/sentinel'
if (!BASE_URL) { console.error('Set SN_INSTANCE_URL.'); process.exit(2) }

function authHeaders() {
    const user = process.env.SN_USER || process.env.SN_SDK_USER
    const pwd = process.env.SN_PASSWORD || process.env.SN_SDK_USER_PWD
    if (user && pwd) return { Authorization: 'Basic ' + Buffer.from(`${user}:${pwd}`).toString('base64') }
    const alias = process.env.SN_AUTH_ALIAS
    if (alias) {
        if (!/^[\w.-]+$/.test(alias)) { console.error('SN_AUTH_ALIAS may contain only letters, digits, "-", "_" and "."'); process.exit(2) }
        const raw = execSync(`now-sdk auth --print ${alias} --format headers`, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
        const h = {}
        for (const line of raw.split(/\r?\n/)) {
            const i = line.indexOf(':')
            if (i > 0) h[line.slice(0, i).trim()] = line.slice(i + 1).trim()
        }
        if (h['X-UserToken'] || h.Cookie) return h
    }
    console.error('No credentials: set SN_USER/SN_PASSWORD or SN_AUTH_ALIAS.')
    process.exit(2)
}

const AUTH = authHeaders()
const results = []

async function call(method, path, { body, headers = {}, auth = true } = {}) {
    const started = Date.now()
    const res = await fetch(BASE_URL + path, {
        method,
        redirect: 'manual',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json', ...(auth ? AUTH : {}), ...headers },
        body,
    })
    let json = null
    try { json = await res.json() } catch { /* not JSON */ }
    return { status: res.status, json: json && json.result !== undefined ? json.result : json, ms: Date.now() - started }
}

async function check(name, fn) {
    try {
        const detail = await fn()
        results.push({ name, ok: true, detail: detail || '' })
    } catch (e) {
        results.push({ name, ok: false, detail: e.message })
    }
}

function expectStatus(r, ...codes) {
    if (!codes.includes(r.status)) throw new Error(`HTTP ${r.status}, expected ${codes.join(' or ')}`)
}

const schema = JSON.parse(readFileSync(new URL('../test/contract/schemas/dashboard.schema.json', import.meta.url), 'utf8'))
const harmless = JSON.stringify([{ event_id: 'SMOKE-' + Date.now(), door_id: 'TEST-SMOKE', event_type: 'DOOR_OPENED' }])

await check('GET /dashboard returns 200 and matches the client contract', async () => {
    const r = await call('GET', API + '/dashboard')
    expectStatus(r, 200)
    const errs = validate(schema, r.json)
    if (errs.length) throw new Error(errs.slice(0, 5).join('; '))
    return `${r.json.open_incidents.length} open incidents, ${r.json.sites.length} sites, ${r.ms} ms`
})

await check('GET /dashboard without credentials is refused (401)', async () => {
    const r = await call('GET', API + '/dashboard', { auth: false })
    expectStatus(r, 401)
})

await check('POST /alarms with invalid JSON returns 400', async () => {
    expectStatus(await call('POST', API + '/alarms', { body: '{not json' }), 400)
})

// 400 with summary.rejected = 1 means the request passed auth + signature policy, the body was parsed,
// and the adapter rejected the harmless event (no record is created).
function reachedAdapter(r) {
    if (r.status !== 400 || !r.json || !r.json.summary || r.json.summary.rejected !== 1) {
        throw new Error(`HTTP ${r.status} ${JSON.stringify(r.json).slice(0, 160)} (expected the adapter to reject the event)`)
    }
}

await check('POST /ingest/access-control (unsigned) follows the signature policy and reaches the adapter', async () => {
    const r = await call('POST', API + '/ingest/access-control', { body: harmless })
    if (r.status === 401) return 'signature_mode=required: unsigned refused'
    reachedAdapter(r)
    return 'signature_mode=optional: body parsed, adapter rejected the harmless event'
})

await check('POST /ingest/unknown-format returns 404', async () => {
    expectStatus(await call('POST', API + '/ingest/fax', { body: harmless }), 404)
})

const secret = process.env.SN_WEBHOOK_SECRET
if (secret) {
    const sign = (key, ts, b) => 'sha256=' + createHmac('sha256', key).update(`${ts}.${b}`).digest('hex')
    await check('Signed webhook with the instance secret passes the signature check', async () => {
        const ts = Math.floor(Date.now() / 1000)
        reachedAdapter(await call('POST', API + '/ingest/access-control', { body: harmless, headers: { 'X-Sentinel-Timestamp': String(ts), 'X-Sentinel-Signature': sign(secret, ts, harmless) } }))
    })
    await check('Webhook signed with a wrong key is refused (401)', async () => {
        const ts = Math.floor(Date.now() / 1000)
        expectStatus(await call('POST', API + '/ingest/access-control', { body: harmless, headers: { 'X-Sentinel-Timestamp': String(ts), 'X-Sentinel-Signature': sign('wrong-key', ts, harmless) } }), 401)
    })
    await check('Webhook with an old timestamp is refused (401, replay window)', async () => {
        const ts = Math.floor(Date.now() / 1000) - 3600
        expectStatus(await call('POST', API + '/ingest/access-control', { body: harmless, headers: { 'X-Sentinel-Timestamp': String(ts), 'X-Sentinel-Signature': sign(secret, ts, harmless) } }), 401)
    })
}

await check('POST /incidents/{id}/steps/{id} with an unknown step returns 404', async () => {
    expectStatus(await call('POST', API + '/incidents/00000000000000000000000000000000/steps/00000000000000000000000000000000', { body: '{"action":"done"}' }), 404)
})

const failed = results.filter((r) => !r.ok)
for (const r of results) console.log(`${r.ok ? '✔' : '✖'} ${r.name}${r.detail ? '  — ' + r.detail : ''}`)
console.log(`\nSmoke test: ${results.length - failed.length}/${results.length} passed against ${new URL(BASE_URL).host}`)
if (process.env.GITHUB_STEP_SUMMARY) {
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### Post-deploy smoke test\n\n| | Check | Detail |\n|---|---|---|\n` +
        results.map((r) => `| ${r.ok ? '✅' : '❌'} | ${r.name} | ${r.detail.replace(/\|/g, '/')} |`).join('\n') + '\n')
}
process.exit(failed.length ? 1 : 0)
