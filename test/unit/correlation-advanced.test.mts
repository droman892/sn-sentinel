import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import {
    isBusinessHours, ruleAppliesAt, adjustPriority, shouldEscalate, isFlapping, comboMatches,
    buildSummary, localTime, durationText, FLAP_LIMIT,
} from '../../src/server/correlation/rules.ts'

const utc = (iso: string) => Date.parse(iso)
const MIN = 60 * 1000

describe('isBusinessHours (07:00-19:00 Mon-Fri, site local standard time)', () => {
    test('Monday 10:00 in Raleigh (UTC-5) is business hours', () => assert.equal(isBusinessHours(utc('2026-12-21T15:00:00Z'), -5), true))
    test('Monday 06:59 local is not', () => assert.equal(isBusinessHours(utc('2026-12-21T11:59:00Z'), -5), false))
    test('Monday 19:00 local is not (end is exclusive)', () => assert.equal(isBusinessHours(utc('2026-12-22T00:00:00Z'), -5), false))
    test('Saturday noon is not', () => assert.equal(isBusinessHours(utc('2026-12-19T17:00:00Z'), -5), false))
    test('the same UTC moment differs by site', () => {
        assert.equal(isBusinessHours(utc('2026-12-21T16:00:00Z'), -8), true)  // 08:00 SF
        assert.equal(isBusinessHours(utc('2026-12-21T13:00:00Z'), -8), false) // 05:00 SF
        assert.equal(isBusinessHours(utc('2026-12-21T13:00:00Z'), -5), true)  // 08:00 Raleigh
    })
    test('a local day boundary crosses UTC midnight correctly', () => assert.equal(isBusinessHours(utc('2026-12-22T02:00:00Z'), -8), true)) // Mon 18:00 SF
})

describe('ruleAppliesAt', () => {
    test('any', () => { assert.equal(ruleAppliesAt('any', true), true); assert.equal(ruleAppliesAt('any', false), true) })
    test('after_hours', () => { assert.equal(ruleAppliesAt('after_hours', true), false); assert.equal(ruleAppliesAt('after_hours', false), true) })
    test('business_hours', () => { assert.equal(ruleAppliesAt('business_hours', true), true); assert.equal(ruleAppliesAt('business_hours', false), false) })
    test('unknown or empty value means any time', () => assert.equal(ruleAppliesAt('', false), true))
})

describe('adjustPriority (site risk)', () => {
    test('high-risk site raises the priority by one level', () => assert.deepEqual(adjustPriority('2', 85).priority, '1'))
    test('the reason explains the change', () => assert.match(adjustPriority('2', 85).reason, /Raised from P2: site risk score 85/))
    test('P1 cannot go higher', () => assert.equal(adjustPriority('1', 99).priority, '1'))
    test('low-risk site lowers the priority by one level', () => assert.equal(adjustPriority('3', 20).priority, '4'))
    test('P4 cannot go lower', () => assert.equal(adjustPriority('4', 0).priority, '4'))
    test('medium risk keeps the rule priority', () => assert.equal(adjustPriority('3', 50).priority, '3'))
    test('boundaries: 80 raises, 79 does not; 20 lowers, 21 does not', () => {
        assert.equal(adjustPriority('3', 80).priority, '2'); assert.equal(adjustPriority('3', 79).priority, '3')
        assert.equal(adjustPriority('3', 20).priority, '4'); assert.equal(adjustPriority('3', 21).priority, '3')
    })
    test('an invalid base priority falls back to 3', () => assert.equal(adjustPriority('x', 50).priority, '3'))
})

describe('shouldEscalate', () => {
    test('escalates at the configured count', () => assert.equal(shouldEscalate(10, 10, '2', '1'), true))
    test('not before the count', () => assert.equal(shouldEscalate(9, 10, '2', '1'), false))
    test('off when escalate_at is 0', () => assert.equal(shouldEscalate(100, 0, '3', '1'), false))
    test('never lowers the priority', () => assert.equal(shouldEscalate(10, 5, '1', '2'), false))
    test('no change when already at the target', () => assert.equal(shouldEscalate(10, 5, '2', '2'), false))
})

describe('isFlapping', () => {
    test(`default limit is ${FLAP_LIMIT}`, () => { assert.equal(isFlapping(FLAP_LIMIT - 1), false); assert.equal(isFlapping(FLAP_LIMIT), true) })
    test('a badge attack (7 alarms) is not flapping', () => assert.equal(isFlapping(7), false))
    test('a custom limit is used, but never below 2', () => { assert.equal(isFlapping(5, 5), true); assert.equal(isFlapping(1, 0), false) })
})

describe('comboMatches (coordinated intrusion)', () => {
    const rule = { first_type: 'invalid_badge', second_type: 'door_forced', window_minutes: 15 }
    const t0 = utc('2026-12-21T15:00:00Z')
    const badge = { alarm_type: 'invalid_badge', site: 'S1', first_ms: t0 }
    test('badge attack, then forced door 5 min later at the same site', () => assert.equal(comboMatches(rule, badge, { alarm_type: 'door_forced', site: 'S1', first_ms: t0 + 5 * MIN }), true))
    test('argument order does not matter', () => assert.equal(comboMatches(rule, { alarm_type: 'door_forced', site: 'S1', first_ms: t0 + 5 * MIN }, badge), true))
    test('wrong order in time (door first) does not match', () => assert.equal(comboMatches(rule, badge, { alarm_type: 'door_forced', site: 'S1', first_ms: t0 - MIN }), false))
    test('outside the window does not match', () => assert.equal(comboMatches(rule, badge, { alarm_type: 'door_forced', site: 'S1', first_ms: t0 + 16 * MIN }), false))
    test('different sites do not match', () => assert.equal(comboMatches(rule, badge, { alarm_type: 'door_forced', site: 'S2', first_ms: t0 + MIN }), false))
    test('other types do not match', () => assert.equal(comboMatches(rule, badge, { alarm_type: 'motion', site: 'S1', first_ms: t0 + MIN }), false))
    test('same moment matches (gap 0)', () => assert.equal(comboMatches(rule, badge, { alarm_type: 'door_forced', site: 'S1', first_ms: t0 }), true))
})

describe('buildSummary (rule-based, free)', () => {
    const base = {
        alarm_type: 'invalid_badge', where: 'DC Mantrap Reader', site: 'Durham Data Center', alarm_count: 6,
        first_ms: utc('2026-12-21T19:02:00Z'), last_ms: utc('2026-12-21T19:04:30Z'), utc_offset: -5,
        priority: '1 - Critical', priority_reason: 'Raised from P2: site risk score 85 (>= 80)', distinct_badges: 3,
    }
    const text = buildSummary(base)
    test('has 3 lines: what, why, next step', () => {
        const lines = text.split('\n')
        assert.equal(lines.length, 3)
        assert.match(lines[0], /^What happened:/); assert.match(lines[1], /^Why it matters:/); assert.match(lines[2], /^Next step:/)
    })
    test('uses site local time and duration', () => assert.match(text, /between 14:02 and 14:04 site time \(3 min\)/))
    test('mentions distinct badges', () => assert.match(text, /using 3 different badges/))
    test('carries the priority reason', () => assert.match(text, /site risk score 85/))
    test('gives a type-specific next step', () => assert.match(text, /badge holders/))
    test('single alarm uses "at" and no plural', () => {
        const t = buildSummary({ ...base, alarm_type: 'door_forced', alarm_count: 1, last_ms: base.first_ms, distinct_badges: 0, where: 'DC Server Hall A Door' })
        assert.match(t, /1 Door Forced Open alarm on DC Server Hall A Door \(Durham Data Center\) at 14:02 site time\./)
        assert.match(t, /Dispatch a guard to DC Server Hall A Door now/)
    })
    test('coordinated summary lists the linked incidents in order', () => {
        const t = buildSummary({ ...base, alarm_type: 'coordinated', children: [
            { number: 'SSI001', alarm_type: 'invalid_badge', where: 'DC Mantrap Reader', alarm_count: 6 },
            { number: 'SSI002', alarm_type: 'door_forced', where: 'DC Server Hall A Door', alarm_count: 1 },
        ] })
        assert.match(t, /Invalid Badge Attempts on DC Mantrap Reader \(SSI001, 6 alarms\), then Door Forced Open on DC Server Hall A Door \(SSI002, 1 alarm\)/)
        assert.match(t, /active intrusion/)
    })
    test('escalation is explained', () => assert.match(buildSummary({ ...base, escalated: true }), /Escalated because the alarm count kept growing/))
})

describe('time helpers', () => {
    test('localTime applies the offset', () => assert.equal(localTime(utc('2026-12-21T02:05:00Z'), -8), '18:05'))
    test('durationText', () => {
        assert.equal(durationText(45 * 1000), '45 s'); assert.equal(durationText(3 * MIN), '3 min'); assert.equal(durationText(90 * MIN), '1.5 h')
    })
})
