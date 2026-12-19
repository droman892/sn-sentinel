import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import { liveBatch, LIVE_INTERVAL_MS, type LiveDevice } from '../../src/client/services/live.ts'

const DEVICES: LiveDevice[] = [
    { device_id: 'ACS-RDU-0001', device_type: 'card_reader', site: 'Raleigh HQ', status: 'online' },
    { device_id: 'ACS-RDU-0002', device_type: 'door_contact', site: 'Raleigh HQ', status: 'online' },
    { device_id: 'VMS-RDU-0101', device_type: 'camera', site: 'Raleigh HQ', status: 'online' },
    { device_id: 'ACS-DAL-0001', device_type: 'card_reader', site: 'Dallas', status: 'online' },
    { device_id: 'ACS-DAL-0002', device_type: 'door_contact', site: 'Dallas', status: 'offline' },
]
type Alarm = { device_id: string; alarm_type: string; external_event_id: string; severity: number }
const seeded = (seed = 1) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
const run = (tick: number, devices = DEVICES) => {
    const b = liveBatch(tick, devices, seeded(tick))
    return { ...b, alarms: b.alarms as Alarm[] }
}

describe('live feed (demo button 6)', () => {
    test('runs every 10 seconds', () => assert.equal(LIVE_INTERVAL_MS, 10000))

    test('every tick sends 2-4 noise alarms with unique IDs', () => {
        const b = run(1)
        assert.equal(b.story, 'background noise')
        assert.ok(b.alarms.length >= 2 && b.alarms.length <= 4)
        assert.equal(new Set(b.alarms.map((x) => x.external_event_id)).size, b.alarms.length)
    })

    test('tick 2: one door held open 3 times (P3 incident)', () => {
        const held = run(2).alarms.filter((x) => x.alarm_type === 'door_held' && x.severity === 3)
        assert.equal(held.length, 3)
        assert.equal(new Set(held.map((x) => x.device_id)).size, 1)
    })

    test('tick 4: a forced door (P1 incident)', () => {
        const b = run(4)
        assert.equal(b.alarms.filter((x) => x.alarm_type === 'door_forced').length, 1)
        assert.match(b.story, /Forced door/)
    })

    test('tick 6: badge attack then a forced door at the same site (coordinated)', () => {
        const b = run(6)
        const badges = b.alarms.filter((x) => x.alarm_type === 'invalid_badge' && x.severity === 2)
        const forced = b.alarms.filter((x) => x.alarm_type === 'door_forced')
        assert.equal(badges.length, 5)
        assert.equal(forced.length, 1)
        const site = (id: string) => DEVICES.find((d) => d.device_id === id)!.site
        assert.equal(site(badges[0].device_id), site(forced[0].device_id))
        assert.match(b.story, /Badge attack/)
    })

    test('the pattern repeats (8 = held, 10 = forced, 18 = coordinated)', () => {
        assert.match(run(8).story, /held/)
        assert.match(run(10).story, /Forced/)
        assert.match(run(18).story, /Badge attack/)
    })

    test('offline devices are never used', () => {
        for (let t = 1; t <= 24; t++) assert.ok(!run(t).alarms.some((x) => x.device_id === 'ACS-DAL-0002'))
    })

    test('no devices: nothing to send, no crash', () => {
        assert.deepEqual(liveBatch(4, []).alarms, [])
    })
})

import { planHealth, MAX_LIVE_OFFLINE } from '../../src/client/services/live.ts'

describe('live feed device health (sporadic, never all at once)', () => {
    const fleet = (offline: string[] = []): LiveDevice[] => Array.from({ length: 20 }, (_, i) => {
        const id = 'DEV-' + i
        return { device_id: id, device_type: 'camera', site: 'S' + (i % 4), status: offline.includes(id) ? 'offline' : 'online' }
    })
    const always = () => 0      // rand() < 0.35 -> true
    const never = () => 0.99    // rand() < 0.35 -> false

    test('silences exactly ONE device on batches 3, 8, 13, ...', () => {
        for (const t of [3, 8, 13]) assert.equal(planHealth(t, fleet(), never).silence.length, 1, `batch ${t}`)
        for (const t of [1, 2, 4, 5, 6, 7, 9, 10]) assert.equal(planHealth(t, fleet(), never).silence.length, 0, `batch ${t}`)
    })

    test(`never more than ${MAX_LIVE_OFFLINE} devices offline from the live feed`, () => {
        assert.equal(planHealth(3, fleet(['DEV-1', 'DEV-2', 'DEV-3']), never).silence.length, 0)
        assert.equal(planHealth(3, fleet(['DEV-1', 'DEV-2']), never).silence.length, 1)
    })

    test('offline devices come back now and then (35% chance per batch)', () => {
        assert.deepEqual(planHealth(1, fleet(['DEV-1', 'DEV-2']), always).recover, ['DEV-1', 'DEV-2'])
        assert.deepEqual(planHealth(1, fleet(['DEV-1', 'DEV-2']), never).recover, [])
    })

    test('online devices send heartbeats every 3rd batch, never the one going silent', () => {
        const p = planHealth(3, fleet(['DEV-0']), never)
        assert.equal(p.heartbeat.length, 18)
        assert.ok(!p.heartbeat.includes(p.silence[0]))
        assert.ok(!p.heartbeat.includes('DEV-0'))
        assert.deepEqual(planHealth(4, fleet(), never).heartbeat, [])
    })

    test('story says what changed', () => {
        assert.match(planHealth(3, fleet(['DEV-9']), always).story, /went silent; DEV-9 back online/)
        assert.equal(planHealth(1, fleet(), never).story, '')
    })
})
