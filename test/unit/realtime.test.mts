import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import { watch, WATCHED_TABLES } from '../../src/client/services/realtime.ts'

function fakeAmb(state = 'opened') {
    const subs: { table: string; cb: (m: unknown) => void }[] = []
    const g = globalThis as unknown as { window: unknown }
    g.window = { amb: { getClient: () => ({
        getConnectionState: () => state,
        getRecordWatcherChannel: (table: string) => ({ subscribe: (cb: (m: unknown) => void) => { subs.push({ table, cb }); return cb }, unsubscribe: () => undefined }),
    }) } }
    return subs
}

describe('real-time watcher (AMB record watcher)', () => {
    test('subscribes to alarms, incidents, devices and maintenance tasks', () => {
        const subs = fakeAmb()
        const w = watch(() => undefined)
        assert.deepEqual(subs.map((s) => s.table), WATCHED_TABLES)
        assert.equal(w.state(), 'live')
        w.stop()
    })
    test('calls onChange with the table of each record event', () => {
        const subs = fakeAmb()
        const seen: string[] = []
        watch((t) => seen.push(t))
        subs[0].cb({}); subs[1].cb({})
        assert.deepEqual(seen, [WATCHED_TABLES[0], WATCHED_TABLES[1]])
    })
    test('reports "connecting" when the channel is not open', () => {
        fakeAmb('closed')
        assert.equal(watch(() => undefined).state(), 'connecting')
    })
    test('falls back to polling without AMB', () => {
        (globalThis as unknown as { window: unknown }).window = {}
        assert.equal(watch(() => undefined).state(), 'polling')
    })
})
