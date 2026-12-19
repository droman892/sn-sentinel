/**
 * Real-time updates with ServiceNow's AMB record watcher (the same channel that lists and forms use).
 * Each insert/update on a watched table calls onChange. If AMB is not available, the caller falls back to polling.
 */
declare global {
    interface Window { amb?: { getClient(): AmbClient } }
}
interface AmbChannel { subscribe(cb: (m: unknown) => void): unknown; unsubscribe?(listener: unknown): void }
interface AmbClient { getRecordWatcherChannel(table: string, query: string, a: null, b: object): AmbChannel; getConnectionState?(): string }

export type LinkState = 'live' | 'connecting' | 'polling'

export const WATCHED_TABLES = [
    'x_2362746_sentinel_alarm', 'x_2362746_sentinel_incident', 'x_2362746_sentinel_device', 'x_2362746_sentinel_maint',
]

export function watch(onChange: (table: string) => void): { state: () => LinkState; stop: () => void } {
    const client = typeof window !== 'undefined' && window.amb && window.amb.getClient ? window.amb.getClient() : null
    if (!client) return { state: () => 'polling', stop: () => undefined }
    const subs: { ch: AmbChannel; l: unknown }[] = []
    for (const table of WATCHED_TABLES) {
        try {
            const ch = client.getRecordWatcherChannel(table, 'sys_idISNOTEMPTY', null, {})
            subs.push({ ch, l: ch.subscribe(() => onChange(table)) })
        } catch (e) {
            /* a table we cannot watch keeps working through the safety poll */
        }
    }
    return {
        state: () => {
            if (!subs.length) return 'polling'
            const s = client.getConnectionState ? client.getConnectionState() : 'opened'
            return s === 'opened' || s === 'connected' ? 'live' : 'connecting'
        },
        stop: () => { for (const s of subs) { try { s.ch.unsubscribe && s.ch.unsubscribe(s.l) } catch (e) { /* ignore */ } } },
    }
}
