import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import { parseUtc, ago, recordUrl, listUrl } from '../../src/client/services/api.ts'
import { scenarios, ALL_DEVICES, SILENT_DEVICES } from '../../src/client/services/scenarios.ts'
import { validatePayload, normalizeTime } from '../../src/server/correlation/rules.ts'

describe('parseUtc', () => {
    test('reads ServiceNow UTC strings', () => assert.equal(parseUtc('2026-12-21 15:00:00')!.toISOString(), '2026-12-21T15:00:00.000Z'))
    test('returns null for empty or invalid values', () => {
        assert.equal(parseUtc(''), null)
        assert.equal(parseUtc('not a date'), null)
    })
})

describe('ago', () => {
    const iso = (msAgo: number) => new Date(Date.now() - msAgo).toISOString().replace('T', ' ').slice(0, 19)
    test('seconds', () => assert.match(ago(iso(5000)), /^\d+s ago$/))
    test('minutes', () => assert.equal(ago(iso(5 * 60000)), '5m ago'))
    test('hours', () => assert.equal(ago(iso(3 * 3600000)), '3h ago'))
    test('days', () => assert.equal(ago(iso(2 * 86400000)), '2d ago'))
    test('empty value', () => assert.equal(ago(''), '—'))
})

describe('URLs', () => {
    test('record URL', () => assert.equal(recordUrl('x_t', 'abc'), '/x_t.do?sys_id=abc'))
    test('list URL encodes the query', () => assert.equal(listUrl('x_t', 'active=true^priority=1'), '/x_t_list.do?sysparm_query=active%3Dtrue%5Epriority%3D1'))
    test('list URL without a query', () => assert.equal(listUrl('x_t'), '/x_t_list.do'))
})

describe('demo scenarios (dashboard buttons)', () => {
    for (const [name, make] of Object.entries(scenarios)) {
        test(`${name}: every alarm is valid for the API`, () => {
            const batch = make() as { [k: string]: unknown }[]
            assert.ok(batch.length > 0)
            for (const a of batch) {
                assert.equal(validatePayload(a).ok, true)
                assert.equal(normalizeTime(a.event_time), a.event_time)
            }
            assert.equal(new Set(batch.map((a) => a.external_event_id)).size, batch.length)
        })
    }
    test('attack: 6 badge swipes + 1 forced door on the data center', () => {
        const b = scenarios.attack() as { alarm_type: string }[]
        assert.equal(b.filter((a) => a.alarm_type === 'invalid_badge').length, 6)
        assert.equal(b.filter((a) => a.alarm_type === 'door_forced').length, 1)
    })
    test('dock: 3 door-held alarms = the rule threshold', () => {
        assert.equal((scenarios.dock() as { alarm_type: string }[]).filter((a) => a.alarm_type === 'door_held').length, 3)
    })
    test('silent devices are part of the device list', () => {
        for (const d of SILENT_DEVICES) assert.ok(ALL_DEVICES.includes(d))
    })
})
