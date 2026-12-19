import { gs, GlideRecord, GlideAggregate, GlideDateTime } from '@servicenow/glide'
import { RestRequest, RestResponse } from './types.ts'
import { stepsFor } from '../playbooks/playbooks.ts'

/**
 * GET /api/x_2362746_sentinel/v1/sentinel/dashboard
 * All SOC dashboard numbers in one call. Aggregation happens on the server (GlideAggregate),
 * so the browser does not download raw alarm rows.
 */

const T_ALARM = 'x_2362746_sentinel_alarm'
const T_INCIDENT = 'x_2362746_sentinel_incident'
const T_DEVICE = 'x_2362746_sentinel_device'
const T_SITE = 'x_2362746_sentinel_site'
const T_MAINT = 'x_2362746_sentinel_maint'
const T_INGEST = 'x_2362746_sentinel_ingest'

function isAuthorized(): boolean {
    return gs.hasRole('x_2362746_sentinel.operator') || gs.hasRole('x_2362746_sentinel.admin')
}

function since24h(): string {
    return ago(24 * 60 * 60)
}

function ago(seconds: number): string {
    const gdt = new GlideDateTime()
    gdt.addSeconds(-seconds)
    return gdt.getValue()
}

// The @servicenow/glide types require a field for COUNT; the platform accepts COUNT without one.
// Agg wraps GlideAggregate with the standard runtime signatures.
type Agg = { addEncodedQuery(q: string): void; addAggregate(a: string, f?: string): void; groupBy(f: string): void; query(): void; next(): boolean; getAggregate(a: string, f?: string): string; getValue(f: string): string; getDisplayValue(f: string): string }
const agg = (table: string): Agg => new GlideAggregate(table as any) as unknown as Agg

function count(table: string, query: string): number {
    const ga = agg(table)
    ga.addEncodedQuery(query)
    ga.addAggregate('COUNT')
    ga.query()
    return ga.next() ? parseInt(ga.getAggregate('COUNT'), 10) || 0 : 0
}

/** Returns { groupValue: count } for a COUNT grouped by one field. */
function countBy(table: string, query: string, field: string): { [k: string]: number } {
    const out: { [k: string]: number } = {}
    const ga = agg(table)
    ga.addEncodedQuery(query)
    ga.addAggregate('COUNT')
    ga.groupBy(field)
    ga.query()
    while (ga.next()) {
        out[ga.getValue(field) || ''] = parseInt(ga.getAggregate('COUNT'), 10) || 0
    }
    return out
}

export function getDashboard(request: RestRequest, response: RestResponse) {
    if (!isAuthorized()) {
        response.setStatus(403)
        response.setBody({ error: 'Requires role x_2362746_sentinel.operator' })
        return
    }

    const window24 = 'sys_created_on>=' + since24h()

    // ---- KPIs ----
    const alarmsByState = countBy(T_ALARM, window24, 'state')
    const alarms24 = Object.keys(alarmsByState).reduce((s, k) => s + alarmsByState[k], 0)
    const incidentsCreated24 = count(T_INCIDENT, window24)
    const kpis = {
        alarms_24h: alarms24,
        suppressed_24h: alarmsByState['suppressed'] || 0,
        correlated_24h: (alarmsByState['correlated'] || 0) + (alarmsByState['closed'] || 0),
        incidents_created_24h: incidentsCreated24,
        noise_reduction_pct: alarms24 > 0 ? Math.round((1 - incidentsCreated24 / alarms24) * 100) : 0,
        open_incidents: count(T_INCIDENT, 'active=true'),
        open_critical: count(T_INCIDENT, 'active=true^priority=1'),
        devices_total: count(T_DEVICE, ''),
        devices_offline: count(T_DEVICE, 'status=offline'),
        devices_degraded: count(T_DEVICE, 'status=degraded'),
        open_maintenance: count(T_MAINT, 'active=true'),
        open_coordinated: count(T_INCIDENT, 'active=true^coordinated=true'),
        escalated_open: count(T_INCIDENT, 'active=true^priority_reasonSTARTSWITHEscalated'),
        unacknowledged_open: count(T_INCIDENT, 'active=true^acknowledged_atISEMPTY^steps_total>0'),
    }
    const suppressionReasons = countBy(T_ALARM, window24 + '^state=suppressed', 'suppression_reason')

    // ---- Alarms by type (24h), split into suppressed vs correlated ----
    const byType: { [k: string]: { type: string; label: string; total: number; suppressed: number; correlated: number } } = {}
    const ga = agg(T_ALARM)
    ga.addEncodedQuery(window24)
    ga.addAggregate('COUNT')
    ga.groupBy('alarm_type')
    ga.groupBy('state')
    ga.query()
    while (ga.next()) {
        const type = ga.getValue('alarm_type') || 'unknown'
        const state = ga.getValue('state')
        const n = parseInt(ga.getAggregate('COUNT'), 10) || 0
        if (!byType[type]) byType[type] = { type: type, label: ga.getDisplayValue('alarm_type') || type, total: 0, suppressed: 0, correlated: 0 }
        byType[type].total += n
        if (state === 'suppressed') byType[type].suppressed += n
        if (state === 'correlated' || state === 'closed') byType[type].correlated += n
    }

    // ---- Open incidents (parents first; children carry their parent number) ----
    const openIncidents: object[] = []
    const inc = new GlideRecord(T_INCIDENT)
    inc.addActiveQuery()
    inc.orderByDesc('coordinated')
    inc.orderBy('priority')
    inc.orderByDesc('first_alarm_time')
    inc.setLimit(50)
    inc.query()
    while (inc.next()) {
        openIncidents.push({
            sys_id: inc.getUniqueValue(),
            number: inc.getValue('number'),
            priority: inc.getValue('priority'),
            priority_label: inc.getDisplayValue('priority'),
            priority_reason: inc.getValue('priority_reason') || '',
            state: inc.getDisplayValue('state'),
            short_description: inc.getValue('short_description'),
            summary: inc.getValue('summary') || '',
            site: inc.getDisplayValue('site'),
            alarm_type: inc.getValue('alarm_type'),
            alarm_count: parseInt(inc.getValue('alarm_count') as string, 10) || 0,
            assignment_group: inc.getDisplayValue('assignment_group'),
            coordinated: inc.getValue('coordinated') === '1',
            parent: inc.getValue('parent') ? inc.getDisplayValue('parent') : '',
            parent_sys_id: inc.getValue('parent') || '',
            // Age = time since the first alarm (the real start of the event), not since the record was created.
            created: inc.getValue('first_alarm_time') || inc.getValue('sys_created_on'),
            playbook: inc.getValue('playbook') ? inc.getDisplayValue('playbook') : '',
            steps_total: parseInt(inc.getValue('steps_total') as string, 10) || 0,
            steps_done: parseInt(inc.getValue('steps_done') as string, 10) || 0,
            acknowledged_at: inc.getValue('acknowledged_at') || '',
            steps: [] as object[],
        })
    }
    const steps = stepsFor(openIncidents.map((r) => (r as { sys_id: string }).sys_id))
    for (let i = 0; i < openIncidents.length; i++) {
        const row = openIncidents[i] as { sys_id: string; steps: object[] }
        row.steps = steps[row.sys_id] || []
    }

    // ---- Mean time to acknowledge (first playbook step), incidents created in the last 24 h ----
    let ackSum = 0, ackN = 0
    const ack = new GlideRecord(T_INCIDENT)
    ack.addEncodedQuery(window24 + '^acknowledged_atISNOTEMPTY^first_alarm_timeISNOTEMPTY')
    ack.setLimit(500)
    ack.query()
    while (ack.next()) {
        const a = new GlideDateTime(ack.getValue('acknowledged_at') as string).getNumericValue()
        const f = new GlideDateTime(ack.getValue('first_alarm_time') as string).getNumericValue()
        if (a >= f) { ackSum += a - f; ackN++ }
    }
    const mttaMinutes = ackN ? Math.round(ackSum / ackN / 60000) : -1

    // ---- Sites with device health ----
    const devicesBySite: { [k: string]: object[] } = {}
    const dev = new GlideRecord(T_DEVICE)
    dev.orderBy('name')
    dev.query()
    while (dev.next()) {
        const siteId = dev.getValue('site') as string
        if (!devicesBySite[siteId]) devicesBySite[siteId] = []
        devicesBySite[siteId].push({
            sys_id: dev.getUniqueValue(),
            name: dev.getValue('name'),
            device_id: dev.getValue('device_id'),
            type: dev.getDisplayValue('device_type'),
            device_type: dev.getValue('device_type'),
            status: dev.getValue('status'),
            location: dev.getValue('location'),
            last_heartbeat: dev.getValue('last_heartbeat'),
        })
    }
    const openBySite = countBy(T_INCIDENT, 'active=true', 'site')
    const alarmsBySite = countBy(T_ALARM, window24, 'site')
    const sites: object[] = []
    const site = new GlideRecord(T_SITE)
    site.addActiveQuery()
    site.orderBy('name')
    site.query()
    while (site.next()) {
        const id = site.getUniqueValue()
        sites.push({
            sys_id: id,
            name: site.getValue('name'),
            code: site.getValue('code'),
            security_level: site.getValue('security_level'),
            city: site.getValue('city'),
            state: site.getValue('state'),
            risk_score: parseInt(site.getValue('risk_score') as string, 10) || 0,
            open_incidents: openBySite[id] || 0,
            alarms_24h: alarmsBySite[id] || 0,
            devices: devicesBySite[id] || [],
        })
    }

    // ---- Recent alarms ----
    const recent: object[] = []
    const al = new GlideRecord(T_ALARM)
    al.orderByDesc('event_time')
    al.orderByDesc('sys_created_on')
    al.setLimit(300)
    al.query()
    while (al.next()) {
        recent.push({
            sys_id: al.getUniqueValue(),
            number: al.getValue('number'),
            type: al.getDisplayValue('alarm_type'),
            alarm_type: al.getValue('alarm_type'),
            device: al.getDisplayValue('device'),
            site: al.getDisplayValue('site'),
            site_id: al.getValue('site'),
            state: al.getValue('state'),
            suppression_reason: al.getValue('suppression_reason') || '',
            incident: al.getDisplayValue('security_incident'),
            event_time: al.getValue('event_time'),
        })
    }

    // ---- API health (from the ingest log) ----
    const hour = 'sys_created_on>=' + ago(3600)
    const avgDur = agg(T_INGEST)
    avgDur.addEncodedQuery(hour)
    avgDur.addAggregate('AVG', 'duration_ms')
    avgDur.addAggregate('MAX', 'duration_ms')
    avgDur.query()
    const hasCalls = avgDur.next()
    const lastCall = new GlideRecord(T_INGEST)
    lastCall.orderByDesc('sys_created_on')
    lastCall.setLimit(1)
    lastCall.query()
    const api_health = {
        calls_1h: count(T_INGEST, hour),
        errors_24h: count(T_INGEST, window24 + '^status_code>=400'),
        alarms_15m: count(T_ALARM, 'sys_created_on>=' + ago(900)),
        avg_ms_1h: hasCalls ? Math.round(parseFloat(avgDur.getAggregate('AVG', 'duration_ms')) || 0) : 0,
        max_ms_1h: hasCalls ? parseInt(avgDur.getAggregate('MAX', 'duration_ms'), 10) || 0 : 0,
        last_call: lastCall.next() ? lastCall.getValue('sys_created_on') : '',
        last_endpoint: lastCall.isValidRecord() ? lastCall.getValue('endpoint') : '',
    }

    response.setStatus(200)
    response.setBody({
        totals: { open_incidents: kpis.open_incidents, alarms_24h: alarms24, devices: kpis.devices_total },
        suppression_reasons: suppressionReasons,
        api_health: api_health,
        generated_at: new GlideDateTime().getValue(),
        is_admin: gs.hasRole('x_2362746_sentinel.admin'),
        kpis: kpis,
        mtta_minutes: mttaMinutes,
        alarms_by_type: Object.keys(byType).map((k) => byType[k]).sort((a, b) => b.total - a.total),
        open_incidents: openIncidents,
        sites: sites,
        recent_alarms: recent,
    })
}
