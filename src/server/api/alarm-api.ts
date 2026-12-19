import { gs } from '@servicenow/glide'
import { ingestAlarm, IngestResult, AlarmPayload } from '../correlation/engine.ts'
import { adapt, FORMATS } from '../integrations/adapters.ts'
import { RestRequest, RestResponse, queryParam } from './types.ts'
import { logIngest } from './ingest-log.ts'
import { checkWebhookSignature } from '../security/webhook.ts'

export const MAX_BATCH = 200

function isAuthorized(): boolean {
    return gs.hasRole('x_2362746_sentinel.integration') || gs.hasRole('x_2362746_sentinel.admin')
}

/**
 * The request body as a string. On the instance, request.body.dataString is a stream that can be read
 * only ONCE, so every handler reads it here exactly once and passes the string on.
 */
export function rawBody(request: RestRequest): string {
    try {
        return request.body ? String(request.body.dataString || '') : ''
    } catch (e) {
        return ''
    }
}

function parseBatch(raw: string, response: RestResponse): unknown[] | null {
    let body: unknown
    try {
        body = JSON.parse(raw)
    } catch (e) {
        response.setStatus(400)
        response.setBody({ error: 'Body must be valid JSON.' })
        return null
    }
    const items = Array.isArray(body) ? body : [body]
    if (items.length === 0 || items.length > MAX_BATCH) {
        response.setStatus(400)
        response.setBody({ error: 'Send between 1 and ' + MAX_BATCH + ' alarms per request.' })
        return null
    }
    return items
}

/** Runs a batch through the engine and writes the response + ingest log. */
function process(endpoint: string, items: (AlarmPayload | { rejected: string })[], async: boolean, response: RestResponse, started: number) {
    const results: IngestResult[] = []
    const summary = { received: items.length, created: 0, queued: 0, duplicate: 0, rejected: 0, suppressed: 0, incidents_created: 0, incidents_updated: 0, coordinated: 0, escalated: 0 }
    for (let i = 0; i < items.length; i++) {
        const item = items[i] as { rejected?: string }
        let r: IngestResult
        if (item && item.rejected) {
            r = { status: 'rejected', message: item.rejected }
        } else {
            try {
                r = ingestAlarm(items[i] as AlarmPayload, { async: async })
            } catch (e) {
                gs.error('SN Sentinel: ingest failed: ' + e)
                r = { status: 'rejected', message: 'Internal error while processing this alarm.' }
            }
        }
        results.push(r)
        if (r.status === 'created') summary.created++
        if (r.status === 'queued') summary.queued++
        if (r.status === 'duplicate') summary.duplicate++
        if (r.status === 'rejected') summary.rejected++
        if (r.state === 'suppressed') summary.suppressed++
        if (r.incident_action === 'created') summary.incidents_created++
        if (r.incident_action === 'attached') summary.incidents_updated++
        if (r.coordinated_incident) summary.coordinated++
        if (r.escalated) summary.escalated++
    }
    const status = summary.rejected === items.length ? 400 : async ? 202 : 200
    response.setStatus(status)
    response.setBody({ summary: summary, results: results })
    logIngest(endpoint, async ? 'async' : 'sync', status, summary, started)
}

/**
 * POST /api/x_2362746_sentinel/v1/sentinel/alarms[?mode=async]
 * Body: one alarm object, or an array (max 200). mode=async stores the alarms, answers 202 at once,
 * and correlates them in the background (event x_2362746_sentinel.correlate).
 */
export function postAlarms(request: RestRequest, response: RestResponse) {
    const started = new Date().getTime()
    if (!isAuthorized()) {
        response.setStatus(403)
        response.setBody({ error: 'Requires role x_2362746_sentinel.integration' })
        return
    }
    const items = parseBatch(rawBody(request), response)
    if (!items) { logIngest('/alarms', 'sync', 400, { rejected: 1 }, started); return }
    process('/alarms', items as AlarmPayload[], queryParam(request, 'mode') === 'async', response, started)
}

/**
 * POST /api/x_2362746_sentinel/v1/sentinel/ingest/{format}
 * Native events from a security system: format = access-control | vms | contact-id.
 * Each event is converted by an adapter, then correlated like a normal alarm.
 * Machine-to-machine webhook: the HMAC signature policy (x_2362746_sentinel.webhook.signature_mode) applies here.
 */
export function postNativeEvents(request: RestRequest, response: RestResponse) {
    const started = new Date().getTime()
    if (!isAuthorized()) {
        response.setStatus(403)
        response.setBody({ error: 'Requires role x_2362746_sentinel.integration' })
        return
    }
    const format = request.pathParams ? String(request.pathParams.format || '') : ''
    if (FORMATS.indexOf(format) < 0) {
        response.setStatus(404)
        response.setBody({ error: 'Unknown format "' + format + '". Use one of: ' + FORMATS.join(', ') })
        return
    }
    // Webhook signature (HMAC-SHA256 + replay window) over the exact raw body, before it is parsed.
    const raw = rawBody(request)
    const sig = checkWebhookSignature(request, raw)
    if (!sig.ok) {
        response.setStatus(401)
        response.setBody({ error: 'Webhook signature check failed: ' + sig.reason + '.' })
        logIngest('/ingest/' + format, 'sync', 401, { rejected: 1 }, started)
        return
    }
    const items = parseBatch(raw, response)
    if (!items) { logIngest('/ingest/' + format, 'sync', 400, { rejected: 1 }, started); return }
    const mapped = items.map((n) => {
        const a = adapt(format, n)
        return a.ok ? a.alarm : { rejected: (a as { ok: false; message: string }).message }
    })
    process('/ingest/' + format, mapped as AlarmPayload[], queryParam(request, 'mode') === 'async', response, started)
}
