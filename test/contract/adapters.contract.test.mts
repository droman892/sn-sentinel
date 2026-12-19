import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { adapt, FORMATS } from '../../src/server/integrations/adapters.ts'
// @ts-expect-error plain ES module without types
import { validate } from '../../scripts/lib/schema.mjs'

/**
 * Contract tests: recorded vendor payloads (fixtures/<format>.json) must map to the alarm contract
 * (schemas/alarm.schema.json) that the correlation engine expects. Add a fixture for every new vendor event.
 */
const load = (f: string) => JSON.parse(readFileSync(new URL(f, import.meta.url), 'utf8'))
const alarmSchema = load('./schemas/alarm.schema.json')

type Case = { name: string; input: unknown; expect: { ok: boolean; alarm?: Record<string, unknown>; message?: string } }

for (const format of FORMATS) {
    const cases: Case[] = load(`./fixtures/${format}.json`)
    describe(`contract: ${format}`, () => {
        test('has accepted and rejected examples', () => {
            assert.ok(cases.some((c) => c.expect.ok), 'no accepted example')
            assert.ok(cases.some((c) => !c.expect.ok), 'no rejected example')
        })
        for (const c of cases) {
            test(c.name, () => {
                const r = adapt(format, c.input)
                assert.equal(r.ok, c.expect.ok, JSON.stringify(r))
                if (r.ok) {
                    assert.deepEqual(validate(alarmSchema, r.alarm), [], 'output breaks the alarm contract')
                    for (const [k, v] of Object.entries(c.expect.alarm || {})) assert.deepEqual(r.alarm[k], v, k)
                } else {
                    assert.ok(r.message.includes(c.expect.message || ''), `"${r.message}" should contain "${c.expect.message}"`)
                }
            })
        }
    })
}

describe('schema validator', () => {
    test('reports type, required, enum and pattern problems', () => {
        const errs = validate(alarmSchema, { external_event_id: 'X-1', device_id: 'D', alarm_type: 'fire', severity: 9 })
        assert.ok(errs.some((e: string) => e.includes('missing required "source"')))
        assert.ok(errs.some((e: string) => e.includes('"fire"')))
        assert.ok(errs.some((e: string) => e.includes('does not match')))
        assert.ok(errs.some((e: string) => e.includes('severity')))
    })
})
