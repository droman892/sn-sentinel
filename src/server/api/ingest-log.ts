import { gs, GlideRecord } from '@servicenow/glide'

export interface IngestCounts {
    received: number; created: number; duplicate: number; rejected: number; suppressed: number; incidents_created: number
}

/** One row per API call: throughput, errors and latency for the "API Health" panel. Never throws. */
export function logIngest(endpoint: string, mode: string, statusCode: number, counts: Partial<IngestCounts>, startedMs: number) {
    try {
        const g = new GlideRecord('x_2362746_sentinel_ingest')
        g.initialize()
        g.setValue('endpoint', endpoint)
        g.setValue('mode', mode)
        g.setValue('caller', gs.getUserName())
        g.setValue('status_code', statusCode)
        g.setValue('received', counts.received || 0)
        g.setValue('created', counts.created || 0)
        g.setValue('duplicate', counts.duplicate || 0)
        g.setValue('rejected', counts.rejected || 0)
        g.setValue('suppressed', counts.suppressed || 0)
        g.setValue('incidents_created', counts.incidents_created || 0)
        g.setValue('duration_ms', Math.max(0, new Date().getTime() - startedMs))
        g.insert()
    } catch (e) {
        gs.warn('SN Sentinel: could not write the ingest log: ' + e)
    }
}
