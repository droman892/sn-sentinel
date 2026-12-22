import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import {
    ALARM_TYPES, validatePayload, normalizeSeverity, normalizeTime, correlationKey,
    reachesThreshold, incidentTitle, noiseReductionPct, resultMessage,
} from '../../src/server/correlation/rules.ts'

describe('validatePayload', () => {
    test('accepts a valid alarm', () => {
        assert.deepEqual(validatePayload({ device_id: 'ACS-1', alarm_type: 'door_forced' }), { ok: true })
    })
    test('rejects non-objects and arrays', () => {
        for (const bad of [null, undefined, 'x', 42, []]) assert.equal(validatePayload(bad).ok, false)
    })
    test('rejects an unknown alarm type and lists the valid types', () => {
        const r = validatePayload({ device_id: 'ACS-1', alarm_type: 'bogus' })
        assert.equal(r.ok, false)
        for (const t of ALARM_TYPES) assert.match(r.message!, new RegExp(t))
    })
    test('requires device_id', () => {
        assert.deepEqual(validatePayload({ alarm_type: 'motion' }), { ok: false, message: 'device_id is required.' })
    })
})

describe('resultMessage', () => {
    test('says success when the alarm created an incident', () => assert.equal(resultMessage('created'), 'success'))
    test('says success when the alarm joined an open incident', () => assert.equal(resultMessage('attached'), 'success'))
    test('a specific message wins over success', () => {
        assert.equal(resultMessage('attached', 'Merged into an incident.'), 'Merged into an incident.')
        assert.equal(resultMessage('none', 'Below threshold (1 of 3).'), 'Below threshold (1 of 3).')
    })
    test('never says success when no incident was created or updated', () => assert.equal(resultMessage('none'), undefined))
})

describe('normalizeSeverity', () => {
    test('keeps 1-4', () => { for (const n of [1, 2, 3, 4]) assert.equal(normalizeSeverity(n), String(n)) })
    test('accepts numeric strings', () => assert.equal(normalizeSeverity('2'), '2'))
    test('defaults out-of-range and missing values to 3', () => {
        for (const v of [0, 5, -1, 'high', undefined, null, '']) assert.equal(normalizeSeverity(v), '3')
    })
})

describe('normalizeTime', () => {
    test('keeps the ServiceNow format', () => assert.equal(normalizeTime('2026-12-19 14:05:00'), '2026-12-19 14:05:00'))
    test('converts ISO-8601 with Z', () => assert.equal(normalizeTime('2026-12-19T14:05:00Z'), '2026-12-19 14:05:00'))
    test('drops milliseconds', () => assert.equal(normalizeTime('2026-12-19T14:05:00.123Z'), '2026-12-19 14:05:00'))
    test('returns empty for missing or invalid values', () => {
        for (const v of [undefined, '', 'yesterday', '2026-12-19', 12345]) assert.equal(normalizeTime(v), '')
    })
})

describe('correlationKey', () => {
    test('groups by device', () => assert.equal(correlationKey('door_held', 'device', 'D1', 'S1'), 'door_held|device|D1'))
    test('groups by site', () => assert.equal(correlationKey('motion', 'site', 'D1', 'S1'), 'motion|site|S1'))
    test('unknown grouping falls back to device', () => assert.equal(correlationKey('tamper', 'zone', 'D1', 'S1'), 'tamper|device|D1'))
    test('same type + same device = same key (alarms correlate)', () =>
        assert.equal(correlationKey('door_held', 'device', 'D1', 'S1'), correlationKey('door_held', 'device', 'D1', 'S2')))
    test('different type = different key (alarms do not mix)', () =>
        assert.notEqual(correlationKey('door_held', 'device', 'D1', 'S1'), correlationKey('door_forced', 'device', 'D1', 'S1')))
})

describe('reachesThreshold', () => {
    test('door held open: 3 in window', () => {
        assert.equal(reachesThreshold(2, 3), false)
        assert.equal(reachesThreshold(3, 3), true)
        assert.equal(reachesThreshold(4, 3), true)
    })
    test('door forced: the first alarm is enough', () => assert.equal(reachesThreshold(1, 1), true))
    test('a threshold of 0 or less behaves like 1', () => {
        assert.equal(reachesThreshold(1, 0), true)
        assert.equal(reachesThreshold(0, 0), false)
    })
})

describe('incidentTitle', () => {
    test('single alarm', () => assert.equal(incidentTitle('door_forced', 'DC Server Hall A Door', 1, 5), 'Door Forced Open - DC Server Hall A Door'))
    test('group of alarms', () => assert.equal(incidentTitle('invalid_badge', 'DC Mantrap Reader', 5, 10), 'Invalid Badge Attempts x5 in 10 min - DC Mantrap Reader'))
    test('unknown type uses the raw value', () => assert.equal(incidentTitle('other', 'X', 1, 5), 'other - X'))
})

describe('noiseReductionPct', () => {
    test('demo story: 22 alarms → 3 incidents = 86%', () => assert.equal(noiseReductionPct(22, 3), 86))
    test('no alarms = 0%', () => assert.equal(noiseReductionPct(0, 0), 0))
    test('every alarm an incident = 0%', () => assert.equal(noiseReductionPct(5, 5), 0))
})
