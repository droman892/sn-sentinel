/**
 * Pure correlation rules (no Glide APIs). The engine uses these, and the unit tests test them in Node.
 */

export const ALARM_TYPES = ['door_forced', 'door_held', 'invalid_badge', 'tamper', 'motion', 'device_offline']

export const ALARM_LABELS: { [k: string]: string } = {
    door_forced: 'Door Forced Open',
    door_held: 'Door Held Open',
    invalid_badge: 'Invalid Badge Attempts',
    tamper: 'Device Tamper',
    motion: 'Motion Detected',
    device_offline: 'Device Offline',
}

export interface PayloadCheck { ok: boolean; message?: string }

/** Validates the parts of an inbound alarm that do not need the database. */
export function validatePayload(payload: unknown): PayloadCheck {
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
        return { ok: false, message: 'Payload must be a JSON object.' }
    }
    const p = payload as { [k: string]: unknown }
    if (ALARM_TYPES.indexOf(String(p.alarm_type || '')) < 0) {
        return { ok: false, message: 'alarm_type must be one of: ' + ALARM_TYPES.join(', ') }
    }
    if (!p.device_id) return { ok: false, message: 'device_id is required.' }
    return { ok: true }
}

/**
 * The message of one alarm result, so an API client never gets an empty message for a processed alarm.
 * A specific message (for example a suppression reason) always wins. An alarm that created or joined
 * an incident is "success".
 */
export function resultMessage(action: 'created' | 'attached' | 'none', message?: string): string | undefined {
    if (message) return message
    return action === 'none' ? undefined : 'success'
}

/** Severity 1-4. Anything else becomes 3 (moderate). */
export function normalizeSeverity(value: unknown): string {
    const n = parseInt(String(value === undefined || value === null || value === '' ? '3' : value), 10)
    return n >= 1 && n <= 4 ? String(n) : '3'
}

/**
 * Accepts "yyyy-MM-dd HH:mm:ss" (UTC) or ISO-8601 ("2026-12-19T14:05:00Z", with optional milliseconds).
 * Returns "yyyy-MM-dd HH:mm:ss", or "" when the value is missing or not a valid time (caller uses "now").
 */
export function normalizeTime(value: unknown): string {
    if (!value) return ''
    const s = String(value).trim().replace('T', ' ').replace(/Z$/, '').replace(/\.\d+$/, '')
    return /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(s) ? s : ''
}

export function correlationKey(alarmType: string, groupBy: string, deviceId: string, siteId: string): string {
    const by = groupBy === 'site' ? 'site' : 'device'
    return alarmType + '|' + by + '|' + (by === 'site' ? siteId : deviceId)
}

/** True when the number of alarms in the window reaches the rule threshold. */
export function reachesThreshold(alarmsInWindow: number, threshold: number): boolean {
    return alarmsInWindow >= Math.max(1, threshold || 1)
}

export function incidentTitle(alarmType: string, where: string, total: number, windowMinutes: number): string {
    const label = ALARM_LABELS[alarmType] || alarmType
    return total > 1 ? label + ' x' + total + ' in ' + windowMinutes + ' min - ' + where : label + ' - ' + where
}

/** Noise reduction: share of alarms that did not become an incident. */
export function noiseReductionPct(alarms: number, incidents: number): number {
    return alarms > 0 ? Math.round((1 - incidents / alarms) * 100) : 0
}

// ---------------------------------------------------------------------------
// Schedules: business hours are 07:00-19:00, Monday-Friday, in site local (standard) time.
// ---------------------------------------------------------------------------
export const BUSINESS_START_HOUR = 7
export const BUSINESS_END_HOUR = 19

export function isBusinessHours(utcMs: number, utcOffsetHours: number, start = BUSINESS_START_HOUR, end = BUSINESS_END_HOUR): boolean {
    const local = new Date(utcMs + utcOffsetHours * 3600 * 1000)
    const day = local.getUTCDay() // 0 = Sunday
    const hour = local.getUTCHours()
    return day >= 1 && day <= 5 && hour >= start && hour < end
}

/** Does a rule with this time condition apply at this moment? */
export function ruleAppliesAt(timeCondition: string, businessHours: boolean): boolean {
    if (timeCondition === 'after_hours') return !businessHours
    if (timeCondition === 'business_hours') return businessHours
    return true
}

// ---------------------------------------------------------------------------
// Priority
// ---------------------------------------------------------------------------
export const HIGH_RISK = 80
export const LOW_RISK = 20

/** Site risk changes the rule priority by one level: risk >= 80 raises it, risk <= 20 lowers it. */
export function adjustPriority(basePriority: string, riskScore: number): { priority: string; reason: string } {
    const base = Math.min(4, Math.max(1, parseInt(basePriority, 10) || 3))
    if (riskScore >= HIGH_RISK && base > 1) return { priority: String(base - 1), reason: `Raised from P${base}: site risk score ${riskScore} (>= ${HIGH_RISK})` }
    if (riskScore <= LOW_RISK && base < 4) return { priority: String(base + 1), reason: `Lowered from P${base}: site risk score ${riskScore} (<= ${LOW_RISK})` }
    return { priority: String(base), reason: `Rule priority P${base} (site risk score ${riskScore})` }
}

/** Escalate when the alarm count reaches escalateAt and the target priority is more urgent (smaller number). */
export function shouldEscalate(alarmCount: number, escalateAt: number, currentPriority: string, escalatePriority: string): boolean {
    if (!escalateAt || escalateAt < 1) return false
    return alarmCount >= escalateAt && parseInt(escalatePriority, 10) < parseInt(currentPriority, 10)
}

// ---------------------------------------------------------------------------
// Flapping: a device that sends too many alarms is broken or being probed. Its alarms are not trusted.
// ---------------------------------------------------------------------------
export const FLAP_LIMIT = 20
export const FLAP_WINDOW_MINUTES = 10

export function isFlapping(alarmsInWindow: number, limit = FLAP_LIMIT): boolean {
    return alarmsInWindow >= Math.max(2, limit)
}

// ---------------------------------------------------------------------------
// Coordinated intrusion: incident of type A, then incident of type B at the same site within N minutes.
// ---------------------------------------------------------------------------
export interface ComboRule { first_type: string; second_type: string; window_minutes: number }
export interface IncidentFacts { alarm_type: string; site: string; first_ms: number }

/** True when `a` and `b` (in either argument order) match the rule: first type starts, second type follows within the window. */
export function comboMatches(rule: ComboRule, a: IncidentFacts, b: IncidentFacts): boolean {
    if (!a.site || a.site !== b.site) return false
    const first = a.alarm_type === rule.first_type && b.alarm_type === rule.second_type ? a
        : b.alarm_type === rule.first_type && a.alarm_type === rule.second_type ? b : null
    if (!first) return false
    const second = first === a ? b : a
    const gap = second.first_ms - first.first_ms
    return gap >= 0 && gap <= (rule.window_minutes || 15) * 60 * 1000
}

// ---------------------------------------------------------------------------
// Incident summary (rule-based, free, deterministic). An optional LLM can rewrite it; see src/server/ai/llm.ts.
// ---------------------------------------------------------------------------
export interface SummaryInput {
    alarm_type: string           // or 'coordinated'
    where: string                // device or site name
    site: string
    alarm_count: number
    first_ms: number
    last_ms: number
    utc_offset: number
    priority: string
    priority_reason?: string
    distinct_badges?: number
    escalated?: boolean
    children?: { number: string; alarm_type: string; where: string; alarm_count: number }[]
}

const NEXT_STEP: { [type: string]: string } = {
    door_forced: 'Dispatch a guard to {where} now. Check the nearest camera, and secure the area if the door does not close.',
    door_held: 'Ask the area owner why the door stays open. Check the camera, then close the door or post a guard.',
    invalid_badge: 'Check the badge holders and their access levels in the access control system. Review the camera at the reader, and dispatch a guard if the badges are not valid.',
    tamper: 'Send a technician to inspect {where}. Treat it as a possible attack until the device is checked.',
    motion: 'Review live video for {site}. If nobody is scheduled on site, dispatch a guard.',
    device_offline: 'Send a technician to restore {where}. Until then, cover the area with a guard or another camera.',
    coordinated: 'Treat this as an active intrusion: dispatch guards to {site}, inform the site security lead, and preserve all video for the incident window.',
}

export function localTime(utcMs: number, offsetHours: number): string {
    const d = new Date(utcMs + offsetHours * 3600 * 1000)
    const p = (n: number) => (n < 10 ? '0' : '') + n
    return p(d.getUTCHours()) + ':' + p(d.getUTCMinutes())
}

export function durationText(ms: number): string {
    const s = Math.max(0, Math.round(ms / 1000))
    if (s < 60) return s + ' s'
    if (s < 3600) return Math.round(s / 60) + ' min'
    return (Math.round(s / 360) / 10) + ' h'
}

export function buildSummary(i: SummaryInput): string {
    const label = i.alarm_type === 'coordinated' ? 'Coordinated Intrusion' : ALARM_LABELS[i.alarm_type] || i.alarm_type
    const span = i.last_ms > i.first_ms
        ? `between ${localTime(i.first_ms, i.utc_offset)} and ${localTime(i.last_ms, i.utc_offset)} site time (${durationText(i.last_ms - i.first_ms)})`
        : `at ${localTime(i.first_ms, i.utc_offset)} site time`
    const what: string[] = []
    if (i.alarm_type === 'coordinated' && i.children && i.children.length) {
        const parts = i.children.map((c) => `${ALARM_LABELS[c.alarm_type] || c.alarm_type} on ${c.where} (${c.number}, ${c.alarm_count} alarm${c.alarm_count === 1 ? '' : 's'})`)
        what.push(`What happened: ${parts.join(', then ')} at ${i.site}, ${span}.`)
    } else {
        what.push(`What happened: ${i.alarm_count} ${label} alarm${i.alarm_count === 1 ? '' : 's'} on ${i.where} (${i.site}) ${span}` +
            (i.distinct_badges && i.distinct_badges > 1 ? `, using ${i.distinct_badges} different badges.` : '.'))
    }
    what.push(`Why it matters: Priority ${i.priority}.` + (i.priority_reason ? ` ${i.priority_reason}.` : '') + (i.escalated ? ' Escalated because the alarm count kept growing.' : ''))
    what.push('Next step: ' + (NEXT_STEP[i.alarm_type] || 'Review the alarms and decide on a response.').replace('{where}', i.where).replace('{site}', i.site))
    return what.join('\n')
}
