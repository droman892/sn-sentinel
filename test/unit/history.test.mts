import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import { generateHistory, seededRandom, utcString, pickOutageDevices } from '../../src/server/demo/history.ts'
import type { HistoryDevice } from '../../src/server/demo/history.ts'
import { validatePayload, normalizeTime, reachesThreshold } from '../../src/server/correlation/rules.ts'

const now = Date.UTC(2026, 11, 21, 15, 0, 0)
const devices: HistoryDevice[] = []
for (const site of ['HQ', 'DC', 'CLT']) {
    for (const t of ['card_reader', 'card_reader', 'door_contact', 'door_contact', 'camera', 'intrusion_sensor']) {
        devices.push({ device_id: `${site}-${t}-${devices.length}`, device_type: t, site_code: site })
    }
}

describe('seededRandom', () => {
    test('is deterministic', () => {
        const a = seededRandom(7), b = seededRandom(7)
        for (let i = 0; i < 20; i++) assert.equal(a(), b())
    })
    test('stays in [0, 1)', () => {
        const r = seededRandom(123)
        for (let i = 0; i < 1000; i++) { const v = r(); assert.ok(v >= 0 && v < 1) }
    })
})

describe('utcString', () => {
    test('formats as ServiceNow UTC', () => assert.equal(utcString(now, 0), '2026-12-21 15:00:00'))
    test('subtracts seconds', () => assert.equal(utcString(now, 3600), '2026-12-21 14:00:00'))
})

describe('generateHistory', () => {
    const plan = generateHistory(devices, now, 42)

    test('creates a realistic volume (~10x the live demo)', () => {
        assert.ok(plan.alarms.length >= 240 && plan.alarms.length <= 360, `got ${plan.alarms.length}`)
        assert.ok(plan.expected_incidents >= 15, `got ${plan.expected_incidents}`)
    })
    test('every alarm passes API validation', () => {
        for (const a of plan.alarms) assert.equal(validatePayload(a).ok, true, JSON.stringify(a))
    })
    test('every event time is valid and inside the last 23 hours', () => {
        for (const a of plan.alarms) {
            assert.equal(normalizeTime(a.event_time), a.event_time)
            const ms = Date.parse(a.event_time.replace(' ', 'T') + 'Z')
            assert.ok(ms <= now && ms >= now - 23 * 3600 * 1000 - 1000, a.event_time)
        }
    })
    test('alarms are sorted oldest first (the engine needs real time order)', () => {
        for (let i = 1; i < plan.alarms.length; i++) assert.ok(plan.alarms[i - 1].event_time <= plan.alarms[i].event_time)
    })
    test('external event IDs are unique (no false duplicates)', () => {
        assert.equal(new Set(plan.alarms.map((a) => a.external_event_id)).size, plan.alarms.length)
    })
    test('contains every incident pattern', () => {
        const types = new Set(plan.alarms.map((a) => a.alarm_type))
        for (const t of ['door_forced', 'door_held', 'invalid_badge', 'tamper', 'motion']) assert.ok(types.has(t), t)
    })
    test('badge attacks reach the threshold (5 swipes on one reader within 10 min)', () => {
        const swipes = plan.alarms.filter((a) => a.alarm_type === 'invalid_badge' && a.severity === 2)
        const byReader = new Map<string, number[]>()
        for (const s of swipes) byReader.set(s.device_id, [...(byReader.get(s.device_id) || []), Date.parse(s.event_time.replace(' ', 'T') + 'Z')])
        const hit = [...byReader.values()].some((times) => times.some((t) => reachesThreshold(times.filter((u) => u >= t && u - t <= 10 * 60 * 1000).length, 5)))
        assert.ok(hit)
    })
    test('the same seed gives the same history', () => {
        const again = generateHistory(devices, now, 42)
        assert.deepEqual(again.alarms.map((a) => [a.device_id, a.alarm_type, a.event_time]), plan.alarms.map((a) => [a.device_id, a.alarm_type, a.event_time]))
    })
    test('works with no devices', () => assert.deepEqual(generateHistory([], now, 1), { alarms: [], expected_incidents: 0 }))
    test('contains a coordinated attack: badge burst, then a forced door at the same site within 15 min', () => {
        const forced = plan.alarms.filter((a) => a.alarm_type === 'door_forced')
        const ms = (t: string) => Date.parse(t.replace(' ', 'T') + 'Z')
        const site = (id: string) => devices.find((d) => d.device_id === id)!.site_code
        const hit = forced.some((f) => plan.alarms.some((b) => b.alarm_type === 'invalid_badge' && b.severity === 2 &&
            site(b.device_id) === site(f.device_id) && ms(f.event_time) - ms(b.event_time) > 0 && ms(f.event_time) - ms(b.event_time) <= 15 * 60 * 1000))
        assert.ok(hit)
    })
    test('contains one flapping device (>= 20 alarms in 10 min)', () => {
        const byDevice = new Map<string, number[]>()
        for (const a of plan.alarms) byDevice.set(a.device_id, [...(byDevice.get(a.device_id) || []), Date.parse(a.event_time.replace(' ', 'T') + 'Z')])
        const flapping = [...byDevice.values()].some((ts) => ts.some((t) => ts.filter((u) => u >= t && u - t <= 10 * 60 * 1000).length >= 20))
        assert.ok(flapping)
    })
})

describe('pickOutageDevices', () => {
    test('picks up to 3 cameras or sensors, one per site', () => {
        const ids = pickOutageDevices(devices)
        assert.equal(ids.length, 3)
        const sites = ids.map((id) => devices.find((d) => d.device_id === id)!.site_code)
        assert.equal(new Set(sites).size, 3)
        for (const id of ids) assert.ok(/camera|intrusion_sensor/.test(id))
    })
})
