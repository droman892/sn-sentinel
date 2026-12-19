import { gs } from '@servicenow/glide'
import { recordHeartbeat, runHealthCheck, HeartbeatPayload, HeartbeatResult } from '../health/health.ts'
import { RestRequest, RestResponse } from './types.ts'
import { logIngest } from './ingest-log.ts'

const MAX_BATCH = 500

function isAuthorized(): boolean {
    return gs.hasRole('x_2362746_sentinel.integration') || gs.hasRole('x_2362746_sentinel.admin')
}

/** POST /api/x_2362746_sentinel/v1/sentinel/heartbeats  Body: one heartbeat or an array. */
export function postHeartbeats(request: RestRequest, response: RestResponse) {
    const started = new Date().getTime()
    if (!isAuthorized()) {
        response.setStatus(403)
        response.setBody({ error: 'Requires role x_2362746_sentinel.integration' })
        return
    }
    let body: unknown
    try {
        body = JSON.parse(request.body.dataString)
    } catch (e) {
        response.setStatus(400)
        response.setBody({ error: 'Body must be valid JSON.' })
        return
    }
    const items: HeartbeatPayload[] = Array.isArray(body) ? (body as HeartbeatPayload[]) : [body as HeartbeatPayload]
    if (items.length === 0 || items.length > MAX_BATCH) {
        response.setStatus(400)
        response.setBody({ error: 'Send between 1 and ' + MAX_BATCH + ' heartbeats per request.' })
        return
    }
    const results: HeartbeatResult[] = []
    const summary = { received: items.length, ok: 0, recovered: 0, rejected: 0, stale: 0 }
    for (let i = 0; i < items.length; i++) {
        const r = recordHeartbeat(items[i])
        results.push(r)
        summary[r.status]++
    }
    response.setStatus(200)
    response.setBody({ summary: summary, results: results })
    logIngest('/heartbeats', 'sync', 200, { received: summary.received, created: summary.ok + summary.recovered, rejected: summary.rejected, duplicate: summary.stale }, started)
}

/** POST /api/x_2362746_sentinel/v1/sentinel/health-check  Runs the device health check now. */
export function postHealthCheck(request: RestRequest, response: RestResponse) {
    if (!isAuthorized()) {
        response.setStatus(403)
        response.setBody({ error: 'Requires role x_2362746_sentinel.integration' })
        return
    }
    response.setStatus(200)
    response.setBody(runHealthCheck())
}
