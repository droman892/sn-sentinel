#!/usr/bin/env node
/**
 * SN Sentinel load test: sends many alarms through POST /alarms and reports throughput and latency.
 *
 * Env: SN_INSTANCE_URL and either SN_CLIENT_ID + SN_CLIENT_SECRET (OAuth, preferred) or SN_USER + SN_PASSWORD (Basic)
 * Args: --alarms 2000 --batch 100 --concurrency 2 [--async]
 *
 * Uses only TEST- style noise (single invalid_badge per device per batch), so it creates few incidents.
 * Run "Reset Demo" afterwards to remove the alarms.
 */
import { randomUUID } from 'node:crypto'
import { integrationAuth, usesOAuth } from './lib/auth.mjs'

const arg = (name, def) => { const i = process.argv.indexOf('--' + name); return i > 0 ? process.argv[i + 1] : def }
const TOTAL = Number(arg('alarms', 2000)), BATCH = Math.min(200, Number(arg('batch', 100))), CONC = Number(arg('concurrency', 2))
const ASYNC = process.argv.includes('--async')
const INSTANCE = (process.env.SN_INSTANCE_URL || '').replace(/\/$/, '')
if (!INSTANCE || !(usesOAuth() || (process.env.SN_USER && process.env.SN_PASSWORD))) { console.error('Set SN_INSTANCE_URL and SN_CLIENT_ID + SN_CLIENT_SECRET (or SN_USER + SN_PASSWORD).'); process.exit(2) }
// One token is enough: a default run takes well under the 30-minute token lifespan.
const AUTH = (await integrationAuth(INSTANCE)).header
const DEVICES = ['ACS-HQ-0001', 'ACS-HQ-0004', 'ACS-DC-0001', 'ACS-DAL-0001', 'ACS-DAL-0003', 'ACS-AUS-0001', 'ACS-AUS-0002', 'ACS-HOU-0001',
    'ACS-IND-0001', 'ACS-IND-0003', 'ACS-FWA-0001', 'ACS-EVV-0001', 'ACS-SCL-0001', 'ACS-SFO-0001', 'ACS-SFO-0003', 'ACS-LAX-0001']

function batch(n) {
    return Array.from({ length: n }, (_, i) => ({
        external_event_id: 'LOAD-' + randomUUID(), device_id: DEVICES[i % DEVICES.length], alarm_type: 'invalid_badge', severity: 4,
        event_time: new Date(Date.now() - Math.floor(Math.random() * 6 * 3600 * 1000)).toISOString().replace('T', ' ').slice(0, 19),
    }))
}

async function send(items) {
    const t = performance.now()
    const res = await fetch(`${INSTANCE}/api/x_2362746_sentinel/v1/sentinel/alarms${ASYNC ? '?mode=async' : ''}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json', Authorization: AUTH }, body: JSON.stringify(items),
    })
    const ms = performance.now() - t
    if (!res.ok && res.status !== 202) throw new Error(`HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`)
    return ms
}

const batches = Math.ceil(TOTAL / BATCH)
const latencies = []
const started = performance.now()
let next = 0
await Promise.all(Array.from({ length: CONC }, async () => {
    while (next < batches) {
        const i = next++
        latencies.push(await send(batch(Math.min(BATCH, TOTAL - i * BATCH))))
        process.stdout.write(`  ${latencies.length}/${batches} batches\r`)
    }
}))
const secs = (performance.now() - started) / 1000
latencies.sort((a, b) => a - b)
const pct = (p) => Math.round(latencies[Math.min(latencies.length - 1, Math.floor(p * latencies.length))])
console.log(`\nAlarms: ${TOTAL} in ${batches} batches of ${BATCH} (concurrency ${CONC}, ${ASYNC ? 'async' : 'sync'})`)
console.log(`Time: ${secs.toFixed(1)} s → ${(TOTAL / secs).toFixed(1)} alarms/s`)
console.log(`Batch latency: p50 ${pct(0.5)} ms · p95 ${pct(0.95)} ms · max ${Math.round(latencies[latencies.length - 1])} ms`)
