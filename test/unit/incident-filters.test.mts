import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import { filterIncidents, isFiltered, matchesAge, NO_FILTER } from '../../src/client/services/incident-filters.ts'

const NOW = Date.parse('2026-12-19T12:00:00Z')
const rows = [
    { number: 'SSI0001001', short_description: 'Door Forced Open at Raleigh HQ', priority: '1', site: 'Raleigh HQ', created: '2026-12-19 11:30:00' },
    { number: 'SSI0001002', short_description: 'Invalid Badge at Dallas', priority: '2', site: 'Dallas', created: '2026-12-19 06:00:00' },
    { number: 'SSI0001003', short_description: 'Door Held Open at Dallas', priority: '3', site: 'Dallas', created: '2026-12-17 09:00:00' },
]
const run = (f: Partial<typeof NO_FILTER>) => filterIncidents(rows, { ...NO_FILTER, ...f }, NOW).map((r) => r.number.slice(-1))

describe('incident filters', () => {
    test('no filter shows everything', () => assert.deepEqual(run({}), ['1', '2', '3']))
    test('search matches number or description, case-insensitive', () => {
        assert.deepEqual(run({ q: '1002' }), ['2'])
        assert.deepEqual(run({ q: 'door' }), ['1', '3'])
    })
    test('priority and site', () => {
        assert.deepEqual(run({ priority: '1' }), ['1'])
        assert.deepEqual(run({ site: 'Dallas' }), ['2', '3'])
        assert.deepEqual(run({ site: 'Dallas', priority: '3' }), ['3'])
    })
    test('age buckets', () => {
        assert.deepEqual(run({ age: '1h' }), ['1'])
        assert.deepEqual(run({ age: '24h' }), ['2'])
        assert.deepEqual(run({ age: 'old' }), ['3'])
        assert.equal(matchesAge('', '1h', NOW), false)
    })
    test('isFiltered', () => {
        assert.equal(isFiltered(NO_FILTER), false)
        assert.equal(isFiltered({ ...NO_FILTER, q: ' ' }), false)
        assert.equal(isFiltered({ ...NO_FILTER, age: 'old' }), true)
    })
})
