import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
// @ts-expect-error plain ES module without types
import { validate } from '../../scripts/lib/schema.mjs'

/**
 * Client <-> server contract for GET /dashboard.
 *  1. Every field the React client declares (src/client/services/api.ts) is required by the schema,
 *     so the server cannot drop a field the UI reads without failing CI.
 *  2. A recorded sample response satisfies the schema.
 * The post-deploy smoke test (scripts/smoke.mjs) checks the LIVE instance against the same schema.
 */
const schema = JSON.parse(readFileSync(new URL('./schemas/dashboard.schema.json', import.meta.url), 'utf8'))
const sample = JSON.parse(readFileSync(new URL('./fixtures/dashboard.sample.json', import.meta.url), 'utf8'))
const client = readFileSync(new URL('../../src/client/services/api.ts', import.meta.url), 'utf8')

/** Top-level field names of an exported interface (nested object types are skipped). */
function fields(iface: string): string[] {
    const start = client.indexOf(`export interface ${iface} {`)
    assert.ok(start >= 0, `interface ${iface} not found`)
    let i = client.indexOf('{', start) + 1, depth = 0, token = ''
    const out: string[] = []
    for (; i < client.length; i++) {
        const c = client[i]
        if (c === '{' || c === '[' || c === '(') depth++
        else if (c === '}' || c === ']' || c === ')') { if (depth === 0) break; depth-- }
        else if (depth === 0) {
            if (c === ':' ) { const m = token.match(/([a-z_0-9]+)\??\s*$/); if (m) out.push(m[1]); token = '' }
            else if (c === ';' || c === '\n') token = ''
            else token += c
        }
    }
    return out
}

const S = schema.properties
const CASES: [string, string[]][] = [
    ['Dashboard', schema.required],
    ['Kpis', S.kpis.required],
    ['ApiHealth', S.api_health.required],
    ['AlarmTypeRow', S.alarms_by_type.items.required],
    ['IncidentRow', S.open_incidents.items.required],
    ['StepRow', S.open_incidents.items.properties.steps.items.required],
    ['SiteRow', S.sites.items.required],
    ['AlarmRow', S.recent_alarms.items.required],
]

describe('contract: GET /dashboard', () => {
    for (const [iface, required] of CASES) {
        test(`schema requires every field of ${iface}`, () => {
            const missing = fields(iface).filter((f) => !required.includes(f))
            assert.deepEqual(missing, [])
        })
    }

    test('the recorded sample response satisfies the schema', () => {
        assert.deepEqual(validate(schema, sample), [])
    })

    test('a response without the playbook fields fails the schema', () => {
        const broken = structuredClone(sample)
        delete broken.open_incidents[0].steps
        assert.ok(validate(schema, broken).some((e: string) => e.includes('"steps"')))
    })
})
