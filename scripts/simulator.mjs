#!/usr/bin/env node
/**
 * SN Sentinel alarm simulator.
 * Acts like an access control / video / intrusion system that sends alarms to ServiceNow.
 *
 * Usage (PowerShell):
 *   $env:SN_INSTANCE = "https://devXXXXX.service-now.com"
 *   # OAuth 2.0 client credentials (preferred, docs/OAUTH.md):
 *   $env:SN_CLIENT_ID = "<client id>"; $env:SN_CLIENT_SECRET = "<client secret>"
 *   # or Basic auth (fallback):
 *   $env:SN_USER     = "sentinel.integration"
 *   npm run sim -- demo          # full demo story
 *   npm run sim -- noise         # background noise only
 *   npm run sim -- attack        # badge attack + forced door at the data center
 *   npm run sim -- dock          # dock door held open 3 times
 *   npm run sim -- replay        # resend the last batch (shows duplicate protection)
 *   npm run sim -- health        # 2 devices go silent -> health check opens maintenance tasks
 *   npm run sim -- recover       # the 2 silent devices come back -> tasks close automatically
 *   npm run sim -- webhook       # native vendor events to /ingest/{format}, HMAC-signed when SN_WEBHOOK_SECRET is set
 *
 * With Basic auth the script asks for the password (it does not store it), or reads $env:SN_PASSWORD.
 * Easiest on Windows: npm run sim:win (credential dialog; add -OAuth for client credentials).
 */
import { randomUUID, createHmac } from 'node:crypto'
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { createInterface } from 'node:readline'
import { integrationAuth } from './lib/auth.mjs'

const BASE = '/api/x_2362746_sentinel/v1/sentinel'
const API_PATH = BASE + '/alarms'
const LAST_BATCH_FILE = new URL('./.last-batch.json', import.meta.url)

const c = {
    dim: (s) => `\x1b[2m${s}\x1b[0m`, bold: (s) => `\x1b[1m${s}\x1b[0m`,
    red: (s) => `\x1b[31m${s}\x1b[0m`, green: (s) => `\x1b[32m${s}\x1b[0m`,
    yellow: (s) => `\x1b[33m${s}\x1b[0m`, cyan: (s) => `\x1b[36m${s}\x1b[0m`,
}

// Devices from the demo data (src/fluent/data/demo-data.now.ts)
const DEVICES = {
    hqLobbyReader: 'ACS-HQ-0001', hqLobbyDoor: 'ACS-HQ-0002', hqDock: 'ACS-HQ-0003', hqExec: 'ACS-HQ-0004',
    hqGarageCam: 'VMS-HQ-0101', dcMantrap: 'ACS-DC-0001', dcHallDoor: 'ACS-DC-0002', dcFence: 'IDS-DC-0201',
    dcHallCam: 'VMS-DC-0101', cltDock: 'ACS-CLT-0001', cltPanel: 'ACS-CLT-0002', cltYardCam: 'VMS-CLT-0101',
}

function utc(secondsAgo = 0) {
    return new Date(Date.now() - secondsAgo * 1000).toISOString().replace('T', ' ').slice(0, 19)
}

function alarm(device_id, alarm_type, secondsAgo = 0, severity = 3, extra = {}) {
    return {
        external_event_id: `SIM-${randomUUID()}`,
        device_id, alarm_type, severity,
        event_time: utc(secondsAgo),
        source: 'sn-sentinel-simulator',
        ...extra,
    }
}

const scenarios = {
    // Normal day: single door-held and bad-swipe events. All stay below thresholds.
    noise: () => [
        alarm(DEVICES.hqLobbyDoor, 'door_held', 600, 4),
        alarm(DEVICES.hqDock, 'door_held', 540, 4),
        alarm(DEVICES.cltDock, 'door_held', 900, 4),
        alarm(DEVICES.hqLobbyReader, 'invalid_badge', 500, 4, { badge_id: 'B-10442' }),
        alarm(DEVICES.hqLobbyReader, 'invalid_badge', 420, 4, { badge_id: 'B-20871' }),
        alarm(DEVICES.hqExec, 'invalid_badge', 380, 4, { badge_id: 'B-10442' }),
        alarm(DEVICES.cltPanel, 'invalid_badge', 360, 4, { badge_id: 'B-33018' }),
        alarm(DEVICES.hqGarageCam, 'motion', 300, 4),
        alarm(DEVICES.cltYardCam, 'motion', 280, 4),
        alarm(DEVICES.hqDock, 'door_held', 240, 4),
        alarm(DEVICES.dcMantrap, 'invalid_badge', 1500, 4, { badge_id: 'B-55120' }),
        alarm(DEVICES.hqLobbyDoor, 'door_held', 120, 4),
    ],
    // Data center: 5 bad swipes on the mantrap in ~2 minutes, then the server hall door is forced.
    attack: () => [
        alarm(DEVICES.dcMantrap, 'invalid_badge', 150, 2, { badge_id: 'B-99001' }),
        alarm(DEVICES.dcMantrap, 'invalid_badge', 120, 2, { badge_id: 'B-99001' }),
        alarm(DEVICES.dcMantrap, 'invalid_badge', 95, 2, { badge_id: 'B-99002' }),
        alarm(DEVICES.dcMantrap, 'invalid_badge', 70, 2, { badge_id: 'B-99002' }),
        alarm(DEVICES.dcMantrap, 'invalid_badge', 45, 2, { badge_id: 'B-99003' }),
        alarm(DEVICES.dcHallDoor, 'door_forced', 20, 1),
        alarm(DEVICES.dcMantrap, 'invalid_badge', 10, 2, { badge_id: 'B-99003' }),
    ],
    // Charlotte dock door held open 3 times in 10 minutes.
    dock: () => [
        alarm(DEVICES.cltDock, 'door_held', 540, 3),
        alarm(DEVICES.cltDock, 'door_held', 300, 3),
        alarm(DEVICES.cltDock, 'door_held', 30, 3),
    ],
}


const SILENT = [DEVICES.dcFence, DEVICES.cltYardCam]

async function post(path, payload, auth) {
    const url = process.env.SN_INSTANCE.replace(/\/$/, '') + BASE + path
    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json', Authorization: auth },
        body: JSON.stringify(payload),
    })
    if (res.status === 401) throw new Error('401 Unauthorized: ServiceNow did not accept the credentials (' + WHO + ').')
    const json = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${JSON.stringify(json).slice(0, 300)}`)
    return json.result || json
}

async function health(auth) {
    const beats = Object.values(DEVICES).map((d) => ({ device_id: d }))
    console.log(c.cyan(`\n▶ Heartbeats: all ${beats.length} devices report now`))
    const hb = await post('/heartbeats', beats, auth)
    console.log(c.dim(`  received ${hb.summary.received}, ok ${hb.summary.ok}, recovered ${hb.summary.recovered}`))
    console.log(c.cyan(`\n▶ ${SILENT.join(', ')} stop sending heartbeats (simulated: 25 min of silence)`))
    const r = (await post('/demo/outage', { device_ids: SILENT, minutes: 25 }, auth)).health_check
    console.log(`  Devices checked   ${r.checked}`)
    console.log(`  Healthy           ${c.green(String(r.healthy))}`)
    console.log(`  Newly offline     ${c.red(r.newly_offline.join(', ') || 'none')}`)
    console.log(`  Tasks created     ${c.red(r.tasks_created.join(', ') || 'none')}`)
}

/** Native vendor events through the adapters, signed like a real webhook sender (X-Sentinel-Signature). */
async function webhook(auth) {
    const secret = (process.env.SN_WEBHOOK_SECRET || '').trim()
    const events = [
        ['access-control', [{ event_id: randomUUID(), door_id: DEVICES.hqExec, event_type: 'ACCESS_DENIED', credential_id: 'B-7781', occurred_at: utc(90) },
                            { event_id: randomUUID(), door_id: DEVICES.hqExec, event_type: 'DOOR_FORCED_OPEN', occurred_at: utc(20) }]],
        ['vms', [{ event_id: randomUUID(), camera_id: DEVICES.hqGarageCam, analytic: 'INTRUSION', confidence: 0.91, timestamp: utc(10) }]],
        ['contact-id', [{ account: 'IDS-DC', zone: '0201', event: '1137', timestamp: utc(5) }]],
    ]
    console.log(c.cyan(`\n▶ Webhook events (${secret ? 'HMAC-SHA256 signed' : c.yellow('unsigned: set SN_WEBHOOK_SECRET to sign')})`))
    for (const [format, batch] of events) {
        const body = JSON.stringify(batch)
        const ts = String(Math.floor(Date.now() / 1000))
        const headers = { 'Content-Type': 'application/json', Accept: 'application/json', Authorization: auth }
        if (secret) {
            headers['X-Sentinel-Timestamp'] = ts
            headers['X-Sentinel-Signature'] = 'sha256=' + createHmac('sha256', secret).update(`${ts}.${body}`).digest('hex')
        }
        const res = await fetch(process.env.SN_INSTANCE.replace(/\/$/, '') + BASE + '/ingest/' + format, { method: 'POST', headers, body })
        const json = await res.json().catch(() => ({}))
        const r = json.result || json
        const line = res.ok ? `received ${r.summary.received}, incidents created ${r.summary.incidents_created}, updated ${r.summary.incidents_updated}` : (r.error?.message || r.error || '')
        console.log(`  ${format.padEnd(15)} HTTP ${res.status}  ${res.ok ? c.green(line) : c.red(line)}`)
    }
}

async function recover(auth) {
    console.log(c.cyan(`\n▶ Silent devices come back: ${SILENT.join(', ')}`))
    const hb = await post('/heartbeats', SILENT.map((d) => ({ device_id: d })), auth)
    for (const r of hb.results) console.log(`  ${r.device_id}  ${r.status === 'recovered' ? c.green('RECOVERED - maintenance task closed') : r.status}`)
}

let WHO = ''

async function getPassword() {
    const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true })
    rl._writeToOutput = (s) => { if (!rl.muted) rl.output.write(s) }
    return new Promise((resolve) => {
        rl.question(`Password for ${process.env.SN_USER}: `, (pw) => { rl.close(); process.stdout.write('\n'); resolve(String(pw).replace(/[\r\n]+/g, '').trim()) })
        rl.muted = true
    })
}

async function send(batch, auth, label) {
    const url = process.env.SN_INSTANCE.replace(/\/$/, '') + API_PATH
    console.log(c.cyan(`\n▶ ${label}: sending ${batch.length} alarm(s)`))
    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json', Authorization: auth },
        body: JSON.stringify(batch),
    })
    if (res.status === 401) {
        throw new Error('401 Unauthorized: ServiceNow did not accept the credentials (' + WHO + '). Check them and try again.')
    }
    const text = await res.text()
    let json
    try { json = JSON.parse(text) } catch { throw new Error(`HTTP ${res.status}: ${text.slice(0, 300)}`) }
    if (!res.ok && !json.result) throw new Error(`HTTP ${res.status}: ${JSON.stringify(json).slice(0, 300)}`)
    const body = json.result || json
    for (const r of body.results || []) {
        const tag = r.incident_action === 'created' ? c.red(`NEW INCIDENT ${r.security_incident}`)
            : r.incident_action === 'attached' ? c.yellow(`attached to ${r.security_incident}`)
            : r.status === 'duplicate' ? c.dim('duplicate - ignored')
            : r.state === 'suppressed' ? c.dim('suppressed (noise)')
            : r.status === 'rejected' ? c.red('REJECTED') : r.state
        console.log(`  ${r.alarm || '-'}  ${tag}${r.message && r.status !== 'created' ? c.dim('  ' + r.message) : ''}`)
    }
    writeFileSync(LAST_BATCH_FILE, JSON.stringify(batch, null, 2))
    return body.summary
}

function total(summaries) {
    const t = { received: 0, suppressed: 0, duplicate: 0, incidents_created: 0, incidents_updated: 0 }
    for (const s of summaries) for (const k of Object.keys(t)) t[k] += s?.[k] || 0
    return t
}

async function main() {
    const name = (process.argv[2] || 'demo').toLowerCase()
    const oauth = process.env.SN_CLIENT_ID && process.env.SN_CLIENT_SECRET
    if (!process.env.SN_INSTANCE || (!oauth && !process.env.SN_USER)) {
        console.error(c.red('Set $env:SN_INSTANCE and either $env:SN_CLIENT_ID + $env:SN_CLIENT_SECRET (OAuth) or $env:SN_USER. See the comment at the top of this file.'))
        process.exit(1)
    }
    const login = await integrationAuth(process.env.SN_INSTANCE, process.env, getPassword)
    const auth = login.header
    WHO = login.who
    console.log(c.dim(`Auth: ${login.mode === 'oauth' ? 'OAuth 2.0 client credentials (Bearer token)' : 'Basic'} as ${login.who}`))
    const summaries = []

    if (name === 'health') { await health(auth); return }
    if (name === 'recover') { await recover(auth); return }
    if (name === 'webhook') { await webhook(auth); return }
    if (name === 'replay') {
        if (!existsSync(LAST_BATCH_FILE)) throw new Error('No previous batch. Run another scenario first.')
        summaries.push(await send(JSON.parse(readFileSync(LAST_BATCH_FILE, 'utf8')), auth, 'Replay last batch'))
    } else if (name === 'demo') {
        const pause = (ms) => new Promise((r) => setTimeout(r, ms))
        summaries.push(await send(scenarios.noise(), auth, '1/3 Normal day - background noise'))
        await pause(1500)
        summaries.push(await send(scenarios.dock(), auth, '2/3 Charlotte dock door keeps being held open'))
        await pause(1500)
        summaries.push(await send(scenarios.attack(), auth, '3/3 Data center - badge attack + forced door'))
    } else if (scenarios[name]) {
        summaries.push(await send(scenarios[name](), auth, name))
    } else {
        throw new Error(`Unknown scenario "${name}". Use: demo, noise, attack, dock, replay, health, recover, webhook`)
    }

    const t = total(summaries)
    const actionable = t.incidents_created
    const reduction = t.received ? Math.round((1 - actionable / t.received) * 100) : 0
    console.log(c.bold('\n──────── Result ────────'))
    console.log(`  Alarms received     ${t.received}`)
    console.log(`  Suppressed as noise ${t.suppressed}`)
    console.log(`  Duplicates ignored  ${t.duplicate}`)
    console.log(`  Incidents created   ${c.red(String(t.incidents_created))}  (updated: ${t.incidents_updated})`)
    console.log(c.green(`  Noise reduction     ${reduction}%  (${t.received} alarms → ${actionable} incidents)`))
}

main().catch((e) => { console.error(c.red('\nError: ' + e.message)); process.exit(1) })
