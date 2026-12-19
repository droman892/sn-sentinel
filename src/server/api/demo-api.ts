import { gs, GlideRecord, GlideDateTime } from '@servicenow/glide'
import { ingestAlarm } from '../correlation/engine.ts'
import { runHealthCheck, simulateSilence } from '../health/health.ts'
import { RestRequest, RestResponse } from './types.ts'
import { generateHistory, pickOutageDevices, CLOSE_NOTES, HistoryDevice } from '../demo/history.ts'

/**
 * POST /api/x_2362746_sentinel/v1/sentinel/demo/reset   (admin only)
 * Puts the app back to a clean demo state:
 *   - deletes all alarm events, security incidents and maintenance tasks
 *   - deletes test devices (device_id starts with "TEST-")
 *   - sets every other device online with a fresh heartbeat
 * Sites, devices and correlation rules (the configuration) are kept.
 */
export function postDemoReset(request: RestRequest, response: RestResponse) {
    if (!gs.hasRole('x_2362746_sentinel.admin')) {
        response.setStatus(403)
        response.setBody({ error: 'Requires role x_2362746_sentinel.admin' })
        return
    }

    const deleted = {
        alarms: wipe('x_2362746_sentinel_alarm', ''),
        incidents: wipe('x_2362746_sentinel_incident', ''),
        maintenance_tasks: wipe('x_2362746_sentinel_maint', ''),
        test_devices: wipe('x_2362746_sentinel_device', 'device_idSTARTSWITHTEST-'),
        ingest_log: wipe('x_2362746_sentinel_ingest', ''),
    }

    const now = new GlideDateTime().getValue()
    let devicesReset = 0
    const dev = new GlideRecord('x_2362746_sentinel_device')
    dev.query()
    while (dev.next()) {
        dev.setValue('status', 'online')
        dev.setValue('last_heartbeat', now)
        dev.update()
        devicesReset++
    }

    gs.info('SN Sentinel demo reset by {0}: {1}', gs.getUserName(), JSON.stringify(deleted))
    response.setStatus(200)
    response.setBody({ deleted: deleted, devices_reset: devicesReset })
}

function wipe(table: string, query: string): number {
    const gr = new GlideRecord(table)
    if (query) gr.addEncodedQuery(query)
    gr.query()
    const n = gr.getRowCount()
    gr.deleteMultiple()
    return n
}

/**
 * POST /api/x_2362746_sentinel/v1/sentinel/demo/history   (admin only)
 * Loads ~23 hours of sample history through the real correlation engine:
 * ~270 alarms → ~20 incidents. Then closes the 10 oldest incidents with operator
 * work notes and takes 3 devices offline (maintenance tasks open).
 */
export function postDemoHistory(request: RestRequest, response: RestResponse) {
    if (!gs.hasRole('x_2362746_sentinel.admin')) {
        response.setStatus(403)
        response.setBody({ error: 'Requires role x_2362746_sentinel.admin' })
        return
    }

    const devices: HistoryDevice[] = []
    const dev = new GlideRecord('x_2362746_sentinel_device')
    dev.addEncodedQuery('device_idNOT LIKETEST-')
    dev.query()
    while (dev.next()) {
        devices.push({
            device_id: dev.getValue('device_id') as string,
            device_type: dev.getValue('device_type') as string,
            site_code: dev.getDisplayValue('site'),
        })
    }

    const plan = generateHistory(devices, new Date().getTime(), Math.floor(Math.random() * 100000) + 1)
    const summary = { alarms: 0, suppressed: 0, incidents_created: 0, incidents_closed: 0, devices_offline: [] as string[] }
    for (let i = 0; i < plan.alarms.length; i++) {
        const r = ingestAlarm(plan.alarms[i])
        summary.alarms++
        if (r.state === 'suppressed') summary.suppressed++
        if (r.incident_action === 'created') summary.incidents_created++
    }

    // Close the 10 oldest open incidents, like an operator would.
    const inc = new GlideRecord('x_2362746_sentinel_incident')
    inc.addActiveQuery()
    inc.orderBy('first_alarm_time')
    inc.setLimit(10)
    inc.query()
    while (inc.next()) {
        inc.setValue('work_notes', CLOSE_NOTES[inc.getValue('alarm_type') as string] || 'Reviewed and resolved by the SOC.')
        inc.setValue('state', '3')
        inc.update()
        summary.incidents_closed++
    }

    // Outage: 3 devices went silent 25 minutes ago.
    simulateSilence(pickOutageDevices(devices), 25)
    summary.devices_offline = runHealthCheck().newly_offline

    gs.info('SN Sentinel sample history loaded by {0}: {1}', gs.getUserName(), JSON.stringify(summary))
    response.setStatus(200)
    response.setBody(summary)
}

/**
 * POST /api/x_2362746_sentinel/v1/sentinel/demo/outage   (admin or integration)
 * Body: { "device_ids": ["IDS-DC-0201", ...], "minutes": 25 }  (defaults: 2 demo devices, 25 minutes)
 * Simulates devices that stopped sending heartbeats, then runs the health check.
 */
export function postDemoOutage(request: RestRequest, response: RestResponse) {
    if (!(gs.hasRole('x_2362746_sentinel.admin') || gs.hasRole('x_2362746_sentinel.integration'))) {
        response.setStatus(403)
        response.setBody({ error: 'Requires role x_2362746_sentinel.admin or x_2362746_sentinel.integration' })
        return
    }
    let body: { device_ids?: string[]; minutes?: number } = {}
    try { body = JSON.parse(request.body.dataString || '{}') || {} } catch (e) { body = {} }
    const ids = Array.isArray(body.device_ids) && body.device_ids.length ? body.device_ids.slice(0, 50) : ['IDS-DC-0201', 'VMS-CLT-0101']
    const silenced = simulateSilence(ids, Math.max(11, Number(body.minutes) || 25))
    const check = runHealthCheck()
    response.setStatus(200)
    response.setBody({ silenced: silenced, health_check: check })
}
