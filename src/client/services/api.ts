declare global {
    interface Window { g_ck: string }
}

const BASE = '/api/x_2362746_sentinel/v1/sentinel'

export interface Kpis {
    alarms_24h: number; suppressed_24h: number; correlated_24h: number; incidents_created_24h: number
    noise_reduction_pct: number; open_incidents: number; open_critical: number
    devices_total: number; devices_offline: number; devices_degraded: number; open_maintenance: number
    open_coordinated: number; escalated_open: number; unacknowledged_open: number
}
export interface ApiHealth { calls_1h: number; errors_24h: number; alarms_15m: number; avg_ms_1h: number; max_ms_1h: number; last_call: string; last_endpoint: string }
export interface AlarmTypeRow { type: string; label: string; total: number; suppressed: number; correlated: number }
export interface IncidentRow {
    sys_id: string; number: string; priority: string; priority_label: string; priority_reason: string; state: string
    short_description: string; summary: string; site: string; alarm_type: string; alarm_count: number; assignment_group: string
    coordinated: boolean; parent: string; parent_sys_id: string; created: string
    playbook: string; steps_total: number; steps_done: number; acknowledged_at: string; steps: StepRow[]
}
export type StepState = 'pending' | 'done' | 'skipped'
export interface StepRow { sys_id: string; order: number; step: string; state: StepState; completed_by: string; completed_at: string; note: string }
export interface DeviceRow { sys_id: string; name: string; device_id: string; type: string; device_type: string; status: string; location: string; last_heartbeat: string }
export interface SiteRow { sys_id: string; name: string; code: string; city: string; state: string; security_level: string; risk_score: number; open_incidents: number; alarms_24h: number; devices: DeviceRow[] }
export interface AlarmRow { sys_id: string; number: string; type: string; alarm_type: string; device: string; site: string; site_id: string; state: string; suppression_reason: string; incident: string; event_time: string }
export interface Dashboard {
    generated_at: string; is_admin: boolean; kpis: Kpis; mtta_minutes: number; alarms_by_type: AlarmTypeRow[]
    totals: { open_incidents: number; alarms_24h: number; devices: number }
    suppression_reasons: { [reason: string]: number }; api_health: ApiHealth
    open_incidents: IncidentRow[]; sites: SiteRow[]; recent_alarms: AlarmRow[]
}

async function call<T>(method: 'GET' | 'POST', path: string, body?: unknown): Promise<T> {
    const res = await fetch(BASE + path, {
        method,
        headers: { Accept: 'application/json', 'Content-Type': 'application/json', 'X-UserToken': window.g_ck },
        body: body === undefined ? undefined : JSON.stringify(body),
    })
    const json = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(json?.error?.message || json?.result?.error || `HTTP ${res.status}`)
    return (json.result ?? json) as T
}

export const api = {
    dashboard: () => call<Dashboard>('GET', '/dashboard'),
    postAlarms: (alarms: object[]) => call<{ summary: { received: number; suppressed: number; incidents_created: number; incidents_updated: number } }>('POST', '/alarms', alarms),
    postHeartbeats: (beats: object[]) => call<{ summary: { received: number; ok: number; recovered: number } }>('POST', '/heartbeats', beats),
    resetDemo: () => call<{ deleted: { alarms: number; incidents: number; maintenance_tasks: number; test_devices: number }; devices_reset: number }>('POST', '/demo/reset', {}),
    loadHistory: () => call<{ alarms: number; suppressed: number; incidents_created: number; incidents_closed: number; devices_offline: string[] }>('POST', '/demo/history', {}),
    outage: (deviceIds: string[]) => call<{ silenced: string[]; health_check: { checked: number; healthy: number; newly_offline: string[]; tasks_created: string[] } }>('POST', '/demo/outage', { device_ids: deviceIds, minutes: 25 }),
    step: (incidentId: string, stepId: string, action: StepState, note = '') =>
        call<{ steps_done: number; steps_total: number; acknowledged_at: string }>('POST', `/incidents/${incidentId}/steps/${stepId}`, { action, note }),
    healthCheck: () => call<{ checked: number; healthy: number; newly_offline: string[]; tasks_created: string[] }>('POST', '/health-check', {}),
}

/** ServiceNow returns UTC "yyyy-MM-dd HH:mm:ss". */
export function parseUtc(value: string): Date | null {
    if (!value) return null
    const d = new Date(value.replace(' ', 'T') + 'Z')
    return isNaN(d.getTime()) ? null : d
}

export function ago(value: string): string {
    const d = parseUtc(value)
    if (!d) return '—'
    const s = Math.max(0, Math.round((Date.now() - d.getTime()) / 1000))
    if (s < 60) return s + 's ago'
    if (s < 3600) return Math.round(s / 60) + 'm ago'
    if (s < 86400) return Math.round(s / 3600) + 'h ago'
    return Math.round(s / 86400) + 'd ago'
}

export const recordUrl = (table: string, sysId: string) => `/${table}.do?sys_id=${sysId}`
export const listUrl = (table: string, query = '') => `/${table}_list.do${query ? '?sysparm_query=' + encodeURIComponent(query) : ''}`
