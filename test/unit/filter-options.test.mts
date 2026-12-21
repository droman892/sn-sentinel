import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import { PRIORITY_OPTIONS, ALARM_TYPE_OPTIONS, siteOptions } from '../../src/client/services/filter-options.ts'

describe('dashboard filter options (fixed lists)', () => {
    test('priorities are always P1 to P4', () => {
        assert.deepEqual(PRIORITY_OPTIONS.map(([v]) => v), ['1', '2', '3', '4'])
    })
    test('alarm types are all six types, whatever the data', () => {
        assert.deepEqual(ALARM_TYPE_OPTIONS.map(([v]) => v), ['door_forced', 'door_held', 'invalid_badge', 'tamper', 'motion', 'device_offline'])
    })
    test('sites: every site, sorted by name, keyed by sys_id or name', () => {
        const sites = [{ sys_id: 'b', name: 'Raleigh Headquarters' }, { sys_id: 'a', name: 'Austin Engineering Campus' }, { sys_id: 'c', name: '' }]
        assert.deepEqual(siteOptions(sites, 'sys_id'), [['a', 'Austin Engineering Campus'], ['b', 'Raleigh Headquarters']])
        assert.deepEqual(siteOptions(sites, 'name').map(([v]) => v), ['Austin Engineering Campus', 'Raleigh Headquarters'])
    })
})
