import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import { adapt, FORMATS, VMS_MIN_CONFIDENCE } from '../../src/server/integrations/adapters.ts'
import { validatePayload } from '../../src/server/correlation/rules.ts'
import { buildChatRequest, parseChatResponse, SYSTEM_PROMPT } from '../../src/server/ai/llm.ts'
import { operationalStatus, ciDescription } from '../../src/server/cmdb/rules.ts'
import { isStaleHeartbeat } from '../../src/server/health/rules.ts'
import { queryParam } from '../../src/server/api/types.ts'

const ok = (r: ReturnType<typeof adapt>) => { assert.equal(r.ok, true, JSON.stringify(r)); return (r as { alarm: { [k: string]: unknown } }).alarm }
const bad = (r: ReturnType<typeof adapt>, re: RegExp) => { assert.equal(r.ok, false); assert.match((r as { message: string }).message, re) }

describe('adapter: access-control', () => {
    test('DOOR_FORCED_OPEN → door_forced, severity 1', () => {
        const a = ok(adapt('access-control', { event_id: 'E1', door_id: 'ACS-DC-0002', event_type: 'DOOR_FORCED_OPEN', occurred_at: '2026-12-21T15:00:00Z' }))
        assert.equal(a.alarm_type, 'door_forced'); assert.equal(a.severity, 1); assert.equal(a.device_id, 'ACS-DC-0002'); assert.equal(a.external_event_id, 'AC-E1')
    })
    test('ACCESS_DENIED keeps the credential as badge_id', () => {
        const a = ok(adapt('access-control', { event_id: 'E2', reader_id: 'ACS-DC-0001', event_type: 'access_denied', credential_id: 'B-1' }))
        assert.equal(a.alarm_type, 'invalid_badge'); assert.equal(a.badge_id, 'B-1')
    })
    test('rejects unknown events and missing IDs', () => {
        bad(adapt('access-control', { event_id: 'E', device_id: 'X', event_type: 'DOOR_OPENED' }), /Unsupported/)
        bad(adapt('access-control', { event_id: 'E', event_type: 'DOOR_HELD_OPEN' }), /device_id/)
        bad(adapt('access-control', { device_id: 'X', event_type: 'DOOR_HELD_OPEN' }), /event_id/)
    })
})

describe('adapter: vms', () => {
    test('INTRUSION → motion, severity 2', () => {
        const a = ok(adapt('vms', { event_id: 'V1', camera_id: 'VMS-DC-0101', analytic: 'INTRUSION', confidence: 0.9 }))
        assert.equal(a.alarm_type, 'motion'); assert.equal(a.severity, 2)
    })
    test('VIDEO_LOSS → device_offline, CAMERA_TAMPER → tamper', () => {
        assert.equal(ok(adapt('vms', { event_id: 'V2', camera_id: 'C', analytic: 'VIDEO_LOSS' })).alarm_type, 'device_offline')
        assert.equal(ok(adapt('vms', { event_id: 'V3', camera_id: 'C', analytic: 'CAMERA_TAMPER' })).alarm_type, 'tamper')
    })
    test(`drops low-confidence analytics (< ${VMS_MIN_CONFIDENCE})`, () => bad(adapt('vms', { event_id: 'V4', camera_id: 'C', analytic: 'MOTION', confidence: 0.3 }), /below/))
})

describe('adapter: contact-id', () => {
    test('1137 (new tamper) → tamper on account-zone device', () => {
        const a = ok(adapt('contact-id', { account: 'IDS-DC', zone: '0201', event: '1137', timestamp: '2026-12-21 15:00:00' }))
        assert.equal(a.alarm_type, 'tamper'); assert.equal(a.device_id, 'IDS-DC-0201')
    })
    test('1130 burglary → motion; 1134 entry/exit → door_forced; 1350 comm trouble → device_offline', () => {
        assert.equal(ok(adapt('contact-id', { account: 'A', zone: '1', event: '1130', timestamp: 't1' })).alarm_type, 'motion')
        assert.equal(ok(adapt('contact-id', { account: 'A', zone: '1', event: '1134', timestamp: 't2' })).alarm_type, 'door_forced')
        assert.equal(ok(adapt('contact-id', { account: 'A', zone: '1', event: '1350', timestamp: 't3' })).alarm_type, 'device_offline')
    })
    test('restore (qualifier 3) is ignored', () => bad(adapt('contact-id', { account: 'A', zone: '1', event: '3137' }), /restore/))
    test('bad event formats and codes are rejected', () => {
        bad(adapt('contact-id', { account: 'A', zone: '1', event: '137' }), /4 digits/)
        bad(adapt('contact-id', { account: 'A', zone: '1', event: '1999' }), /Unsupported/)
        bad(adapt('contact-id', { zone: '1', event: '1137' }), /account and zone/)
    })
    test('the same event + timestamp gives the same ID (duplicates are caught)', () => {
        const e = { account: 'A', zone: '1', event: '1137', timestamp: '2026-12-21 15:00:00' }
        assert.equal(ok(adapt('contact-id', e)).external_event_id, ok(adapt('contact-id', { ...e })).external_event_id)
    })
})

describe('adapters: common', () => {
    test('every successful adapter result passes API validation', () => {
        const samples: [string, object][] = [
            ['access-control', { event_id: '1', device_id: 'D', event_type: 'DOOR_HELD_OPEN' }],
            ['vms', { event_id: '2', camera_id: 'C', analytic: 'MOTION' }],
            ['contact-id', { account: 'A', zone: '1', event: '1144', timestamp: 't' }],
        ]
        for (const [f, n] of samples) assert.equal(validatePayload(ok(adapt(f, n))).ok, true, f)
    })
    test('unknown format and non-object input are rejected', () => {
        bad(adapt('syslog', {}), /Unknown format/)
        for (const f of FORMATS) bad(adapt(f, null), /JSON object/)
    })
})

describe('optional LLM summary (off by default)', () => {
    test('builds an OpenAI-compatible request with the facts', () => {
        const r = buildChatRequest('m', 'facts')
        assert.equal(r.model, 'm'); assert.equal(r.messages[0].content, SYSTEM_PROMPT); assert.equal(r.messages[1].content, 'facts')
        assert.ok(r.temperature <= 0.3 && r.max_tokens <= 300)
    })
    test('parses a normal response', () => assert.equal(parseChatResponse(JSON.stringify({ choices: [{ message: { content: '  A guard should check the door now, please.  ' } }] })), 'A guard should check the door now, please.'))
    test('unusable responses return empty (caller keeps the rule-based summary)', () => {
        for (const b of ['not json', '{}', JSON.stringify({ choices: [] }), JSON.stringify({ choices: [{ message: { content: 'short' } }] })]) assert.equal(parseChatResponse(b), '')
    })
})

describe('CMDB mapping', () => {
    test('device status → operational status', () => {
        assert.equal(operationalStatus('online'), '1'); assert.equal(operationalStatus('offline'), '2'); assert.equal(operationalStatus('maintenance'), '3')
    })
    test('CI description', () => assert.equal(ciDescription('card_reader', 'Lobby', 'Dallas Regional Office'), 'SN Sentinel card reader at Lobby (Dallas Regional Office)'))
})

describe('stale heartbeats', () => {
    test('older than the last stored heartbeat is stale', () => assert.equal(isStaleHeartbeat(1000, 2000), true))
    test('newer or equal is fine', () => { assert.equal(isStaleHeartbeat(2000, 2000), false); assert.equal(isStaleHeartbeat(3000, 2000), false) })
    test('first heartbeat ever is fine', () => assert.equal(isStaleHeartbeat(1000, 0), false))
})

describe('REST query parameters', () => {
    test('array form (platform)', () => assert.equal(queryParam({ body: { dataString: '' }, queryParams: { mode: ['async'] } }, 'mode'), 'async'))
    test('string form and missing', () => {
        assert.equal(queryParam({ body: { dataString: '' }, queryParams: { mode: 'async' } }, 'mode'), 'async')
        assert.equal(queryParam({ body: { dataString: '' } }, 'mode'), '')
    })
})
