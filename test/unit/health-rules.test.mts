import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import { isOverdue, maintenancePriority, statusAfterHeartbeat, MISSED_BEATS_ALLOWED } from '../../src/server/health/rules.ts'

const MIN = 60 * 1000
const now = Date.UTC(2026, 11, 21, 15, 0, 0)

describe('isOverdue (300 s interval, 2 missed beats allowed = 10 min)', () => {
    test('allows 2 missed beats', () => assert.equal(MISSED_BEATS_ALLOWED, 2))
    test('9 minutes silent: still healthy', () => assert.equal(isOverdue(now - 9 * MIN, 300, now), false))
    test('exactly 10 minutes: still healthy', () => assert.equal(isOverdue(now - 10 * MIN, 300, now), false))
    test('11 minutes silent: overdue', () => assert.equal(isOverdue(now - 11 * MIN, 300, now), true))
    test('25 minutes silent (outage demo): overdue', () => assert.equal(isOverdue(now - 25 * MIN, 300, now), true))
    test('an invalid interval falls back to 300 s', () => {
        assert.equal(isOverdue(now - 9 * MIN, 0, now), false)
        assert.equal(isOverdue(now - 11 * MIN, -5, now), true)
    })
})

describe('maintenancePriority', () => {
    test('critical and high sites get High (2)', () => {
        assert.equal(maintenancePriority('critical'), '2')
        assert.equal(maintenancePriority('high'), '2')
    })
    test('other sites get Moderate (3)', () => {
        for (const l of ['medium', 'low', '', 'unknown']) assert.equal(maintenancePriority(l), '3')
    })
})

describe('statusAfterHeartbeat', () => {
    test('online stays online', () => assert.deepEqual(statusAfterHeartbeat('online'), { status: 'online', recovered: false }))
    test('offline → online is a recovery', () => assert.deepEqual(statusAfterHeartbeat('offline'), { status: 'online', recovered: true }))
    test('degraded → online is a recovery', () => assert.deepEqual(statusAfterHeartbeat('degraded'), { status: 'online', recovered: true }))
    test('a device can report degraded', () => assert.deepEqual(statusAfterHeartbeat('online', 'degraded'), { status: 'degraded', recovered: false }))
    test('offline → degraded is not a full recovery', () => assert.deepEqual(statusAfterHeartbeat('offline', 'degraded'), { status: 'degraded', recovered: false }))
    test('maintenance is never changed by a heartbeat', () => assert.deepEqual(statusAfterHeartbeat('maintenance'), { status: 'maintenance', recovered: false }))
})
