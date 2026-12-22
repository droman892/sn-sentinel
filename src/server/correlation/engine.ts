import { gs, GlideRecord, GlideDateTime } from '@servicenow/glide'
import {
    validatePayload, normalizeSeverity, normalizeTime, correlationKey, reachesThreshold, incidentTitle,
    isBusinessHours, ruleAppliesAt, adjustPriority, shouldEscalate, isFlapping, comboMatches, buildSummary, resultMessage,
    ALARM_LABELS, FLAP_LIMIT, FLAP_WINDOW_MINUTES,
} from './rules.ts'
import { openTaskFor } from '../health/health.ts'
import { maybeRewriteSummary } from '../ai/llm-call.ts'

/**
 * SN Sentinel correlation engine.
 *
 * For one inbound alarm:
 *   1. Validate. 2. Drop duplicates (external_event_id). 3. Resolve device + site. 4. Save the alarm.
 *   (async mode stops here; a Script Action runs step 5 later.)
 *   5. Correlate:
 *      a. Maintenance window for the site/device      → suppressed (maintenance_window)
 *      b. Device flapping (too many alarms)           → suppressed (flapping) + one maintenance task
 *      c. First active rule whose schedule applies    → none apply: suppressed (outside_schedule)
 *      d. Open incident with the same key in window   → attach (+ escalate when the count is high)
 *      e. Below the threshold                         → suppressed (below_threshold)
 *      f. Threshold reached                           → one incident; priority adjusted by site risk
 *      g. Concurrency guard: duplicate open incidents with the same key are merged into the oldest
 *      h. Coordinated rules: a matching incident of the paired type at the same site → parent incident
 */

const T_ALARM = 'x_2362746_sentinel_alarm'
const T_DEVICE = 'x_2362746_sentinel_device'
const T_RULE = 'x_2362746_sentinel_rule'
const T_INCIDENT = 'x_2362746_sentinel_incident'
const T_SITE = 'x_2362746_sentinel_site'
const T_COMBO = 'x_2362746_sentinel_combo'
const T_WINDOW = 'x_2362746_sentinel_mwindow'
const T_MAINT = 'x_2362746_sentinel_maint'
const STATE_CANCELLED = '7'

export interface AlarmPayload {
    external_event_id?: string
    device_id?: string
    alarm_type?: string
    severity?: string | number
    event_time?: string
    [key: string]: unknown
}

export interface IngestResult {
    status: 'created' | 'duplicate' | 'rejected' | 'queued'
    alarm?: string
    alarm_sys_id?: string
    state?: string
    suppression_reason?: string
    security_incident?: string
    incident_action?: 'created' | 'attached' | 'none'
    coordinated_incident?: string
    escalated?: boolean
    message?: string
}

export interface IngestOptions { async?: boolean }

export function ingestAlarm(payload: AlarmPayload, options?: IngestOptions): IngestResult {
    const check = validatePayload(payload)
    if (!check.ok) return { status: 'rejected', message: check.message }
    const alarmType = String(payload.alarm_type)

    const externalId = payload.external_event_id ? String(payload.external_event_id) : ''
    if (externalId) {
        const dup = new GlideRecord(T_ALARM)
        dup.addQuery('external_event_id', externalId)
        dup.setLimit(1)
        dup.query()
        if (dup.next()) {
            return {
                status: 'duplicate', alarm: dup.getValue('number') as string, alarm_sys_id: dup.getUniqueValue(),
                state: dup.getValue('state') as string, message: 'An alarm with this external_event_id was already received.',
            }
        }
    }

    const device = new GlideRecord(T_DEVICE)
    const deviceFound = device.get('device_id', String(payload.device_id))

    const alarm = new GlideRecord(T_ALARM)
    alarm.initialize()
    alarm.setValue('external_event_id', externalId)
    alarm.setValue('alarm_type', alarmType)
    alarm.setValue('severity', normalizeSeverity(payload.severity))
    alarm.setValue('event_time', parseEventTime(payload.event_time).getValue())
    alarm.setValue('raw_payload', JSON.stringify(payload))
    alarm.setValue('state', 'new')
    if (deviceFound) {
        alarm.setValue('device', device.getUniqueValue())
        alarm.setValue('site', device.getValue('site'))
    }
    if (!alarm.insert()) return { status: 'rejected', message: 'The alarm could not be saved.' }

    if (!deviceFound) {
        gs.warn('SN Sentinel: alarm {0} references unknown device_id {1}', alarm.getValue('number'), String(payload.device_id))
        return result(alarm, 'none', '', 'Unknown device_id. Alarm saved but not correlated.')
    }
    if (options && options.async) {
        gs.eventQueue('x_2362746_sentinel.correlate', alarm, '', '')
        return { status: 'queued', alarm: alarm.getValue('number') as string, alarm_sys_id: alarm.getUniqueValue(), state: 'new' }
    }
    return correlate(alarm)
}

export function correlate(alarm: GlideRecord): IngestResult {
    const alarmType = alarm.getValue('alarm_type') as string
    const eventTime = alarm.getValue('event_time') as string
    const eventMs = toMs(eventTime)
    const site = new GlideRecord(T_SITE)
    site.get(alarm.getValue('site') as string)

    // a. Maintenance window
    const mw = new GlideRecord(T_WINDOW)
    mw.addActiveQuery()
    mw.addQuery('site', alarm.getValue('site'))
    mw.addEncodedQuery('deviceISEMPTY^ORdevice=' + alarm.getValue('device'))
    mw.addQuery('start', '<=', eventTime)
    mw.addQuery('end', '>=', eventTime)
    mw.setLimit(1)
    mw.query()
    if (mw.next()) return suppress(alarm, 'maintenance_window', 'Maintenance window: ' + mw.getValue('name') + '.')

    // b. Flapping device
    if (deviceIsFlapping(alarm)) return suppress(alarm, 'flapping', 'Device is flapping (too many alarms). A maintenance task is open.')

    // c. Rule whose schedule applies
    const business = isBusinessHours(eventMs, parseInt(site.getValue('utc_offset') as string, 10) || 0)
    const rule = new GlideRecord(T_RULE)
    rule.addActiveQuery()
    rule.addQuery('alarm_type', alarmType)
    rule.orderBy('order')
    rule.query()
    let found = false
    let anyRule = false
    while (rule.next()) {
        anyRule = true
        if (ruleAppliesAt(rule.getValue('time_condition') as string || 'any', business)) { found = true; break }
    }
    if (!anyRule) return result(alarm, 'none', '', 'No active correlation rule for this alarm type.')
    if (!found) return suppress(alarm, 'outside_schedule', 'No rule applies at this time (' + (business ? 'business hours' : 'after hours') + ').')

    const groupBy = (rule.getValue('group_by') as string) || 'device'
    const key = correlationKey(alarmType, groupBy, alarm.getValue('device') as string, alarm.getValue('site') as string)
    const windowMinutes = parseInt(rule.getValue('window_minutes') as string, 10) || 10
    const threshold = parseInt(rule.getValue('threshold') as string, 10) || 1
    const windowStart = shift(eventTime, -60 * windowMinutes)
    const windowEnd = shift(eventTime, 60 * windowMinutes)
    alarm.setValue('correlation_key', key)

    // d. Attach to an open incident whose time span (± window) contains this alarm
    const open = new GlideRecord(T_INCIDENT)
    open.addActiveQuery()
    open.addQuery('correlation_key', key)
    open.addQuery('last_alarm_time', '>=', windowStart)
    open.addQuery('first_alarm_time', '<=', windowEnd)
    open.orderBy('sys_created_on')
    open.setLimit(1)
    open.query()
    if (open.next()) {
        linkAlarm(alarm, open.getUniqueValue())
        alarm.update()
        const escalated = addAlarmToIncident(open, alarm, rule)
        const r = result(alarm, 'attached', open.getValue('number') as string)
        r.escalated = escalated
        const parent = open.getValue('parent') as string
        if (parent) r.coordinated_incident = numberOf(parent)
        return r
    }

    // e. Count unlinked alarms with this key in the window
    const pending = new GlideRecord(T_ALARM)
    pending.addQuery('correlation_key', key)
    pending.addQuery('security_incident', '')
    pending.addQuery('state', 'IN', 'new,suppressed')
    pending.addEncodedQuery('suppression_reasonISEMPTY^ORsuppression_reason=below_threshold')
    pending.addQuery('event_time', '>=', windowStart)
    pending.addQuery('event_time', '<=', windowEnd)
    pending.addQuery('sys_id', '!=', alarm.getUniqueValue())
    pending.query()
    const others: string[] = []
    while (pending.next()) others.push(pending.getUniqueValue())
    const total = others.length + 1
    if (!reachesThreshold(total, threshold)) {
        return suppress(alarm, 'below_threshold', 'Below threshold (' + total + ' of ' + threshold + ' in ' + windowMinutes + ' min). Alarm suppressed.')
    }

    // f. Create the incident
    const risk = parseInt(site.getValue('risk_score') as string, 10)
    const prio = adjustPriority(rule.getValue('incident_priority') as string, isNaN(risk) ? 50 : risk)
    const incident = new GlideRecord(T_INCIDENT)
    incident.initialize()
    incident.setValue('alarm_type', alarmType)
    incident.setValue('site', alarm.getValue('site'))
    incident.setValue('device', groupBy === 'device' ? alarm.getValue('device') : '')
    incident.setValue('priority', prio.priority)
    incident.setValue('priority_reason', prio.reason)
    incident.setValue('correlation_key', key)
    incident.setValue('correlation_rule', rule.getUniqueValue())
    incident.setValue('alarm_count', total)
    incident.setValue('first_alarm_time', earliestEventTime(others, alarm))
    incident.setValue('last_alarm_time', eventTime)
    const where = groupBy === 'site' ? alarm.getDisplayValue('site') : alarm.getDisplayValue('device')
    incident.setValue('short_description', incidentTitle(alarmType, where, total, windowMinutes))
    incident.setValue('description', 'Created automatically by SN Sentinel.\nCorrelation rule: ' + rule.getValue('name') +
        '\nAlarms in group: ' + total + ' (threshold ' + threshold + ' within ' + windowMinutes + ' minutes).\nPriority: ' + prio.reason + '.')
    if (site.getValue('support_group')) incident.setValue('assignment_group', site.getValue('support_group'))
    const incidentId = incident.insert()

    for (let i = 0; i < others.length; i++) {
        const o = new GlideRecord(T_ALARM)
        if (o.get(others[i])) { linkAlarm(o, incidentId); o.update() }
    }
    linkAlarm(alarm, incidentId)
    alarm.update()

    // g. Concurrency guard (only incidents of the same episode: time spans that overlap the window)
    const keeper = mergeDuplicateIncidents(key, windowStart, windowEnd)
    if (keeper && keeper !== incidentId) {
        const r = result(alarm, 'attached', numberOf(keeper))
        r.message = 'Merged into an incident that a parallel request created.'
        return r
    }

    refreshSummary(incidentId)
    gs.info('SN Sentinel: created {0} from {1} alarm(s), key {2}', incident.getValue('number'), String(total), key)

    // h. Coordinated intrusion
    const r = result(alarm, 'created', incident.getValue('number') as string)
    const parent = linkCoordinated(incidentId)
    if (parent) r.coordinated_incident = numberOf(parent)
    return r
}

// ---------------------------------------------------------------------------
// Incident updates
// ---------------------------------------------------------------------------

/** Adds one alarm to an open incident (count, last time, escalation, summary). Returns true when escalated. */
function addAlarmToIncident(incident: GlideRecord, alarm: GlideRecord, rule: GlideRecord): boolean {
    const count = (parseInt(incident.getValue('alarm_count') as string, 10) || 0) + 1
    incident.setValue('alarm_count', count)
    incident.setValue('last_alarm_time', laterOf(incident.getValue('last_alarm_time') as string, alarm.getValue('event_time') as string))
    let note = 'Correlated alarm ' + alarm.getValue('number') + ' attached. Total alarms: ' + count + '.'
    let escalated = false
    const escalateAt = parseInt(rule.getValue('escalate_at') as string, 10) || 0
    const target = (rule.getValue('escalate_priority') as string) || '1'
    if (shouldEscalate(count, escalateAt, incident.getValue('priority') as string, target)) {
        note += ' ESCALATED from P' + incident.getValue('priority') + ' to P' + target + ' (' + count + ' alarms >= ' + escalateAt + ').'
        incident.setValue('priority', target)
        incident.setValue('priority_reason', 'Escalated to P' + target + ': alarm count reached ' + escalateAt)
        escalated = true
    }
    incident.setValue('work_notes', note)
    incident.update()
    refreshSummary(incident.getUniqueValue())

    const parentId = incident.getValue('parent') as string
    if (parentId) {
        const parent = new GlideRecord(T_INCIDENT)
        if (parent.get(parentId) && parent.getValue('coordinated') === '1') {
            parent.setValue('alarm_count', (parseInt(parent.getValue('alarm_count') as string, 10) || 0) + 1)
            parent.setValue('last_alarm_time', laterOf(parent.getValue('last_alarm_time') as string, alarm.getValue('event_time') as string))
            parent.update()
            refreshSummary(parentId)
        }
    }
    return escalated
}

/**
 * Concurrency guard. Two parallel requests can both decide to create an incident for the same key and episode.
 * Keep the oldest open incident, move the alarms of the others into it, and cancel the others.
 * Only incidents whose time span overlaps [windowStart, windowEnd] are duplicates: an older open incident
 * for the same device from hours earlier is a separate event and is never merged.
 * Returns the sys_id of the incident that remains.
 */
export function mergeDuplicateIncidents(key: string, windowStart: string, windowEnd: string): string {
    const inc = new GlideRecord(T_INCIDENT)
    inc.addActiveQuery()
    inc.addQuery('correlation_key', key)
    inc.addQuery('last_alarm_time', '>=', windowStart)
    inc.addQuery('first_alarm_time', '<=', windowEnd)
    inc.addQuery('coordinated', false)
    inc.orderBy('sys_created_on')
    inc.orderBy('number')
    inc.query()
    let keeper = ''
    let keeperRec: GlideRecord | null = null
    while (inc.next()) {
        if (!keeper) {
            keeper = inc.getUniqueValue()
            keeperRec = new GlideRecord(T_INCIDENT)
            keeperRec.get(keeper)
            continue
        }
        const dupId = inc.getUniqueValue()
        const moved = new GlideRecord(T_ALARM)
        moved.addQuery('security_incident', dupId)
        moved.query()
        let n = 0
        while (moved.next()) { moved.setValue('security_incident', keeper); moved.update(); n++ }
        const dup = new GlideRecord(T_INCIDENT)
        dup.get(dupId)
        dup.setValue('state', STATE_CANCELLED)
        dup.setValue('work_notes', 'Merged into ' + keeperRec!.getValue('number') + ' (duplicate created by a parallel request). ' + n + ' alarm(s) moved.')
        dup.update()
        keeperRec!.setValue('alarm_count', (parseInt(keeperRec!.getValue('alarm_count') as string, 10) || 0) + n)
        keeperRec!.setValue('work_notes', 'Merged duplicate ' + dup.getValue('number') + ': ' + n + ' alarm(s) moved here.')
        keeperRec!.update()
    }
    return keeper
}

/**
 * Coordinated rules. When a new incident and another open incident at the same site match a rule
 * (first type, then second type within N minutes), both become children of one Coordinated Intrusion
 * parent incident. Returns the parent sys_id, or ''.
 */
export function linkCoordinated(incidentId: string): string {
    const me = new GlideRecord(T_INCIDENT)
    if (!me.get(incidentId) || me.getValue('coordinated') === '1') return ''
    const myType = me.getValue('alarm_type') as string
    const mine = { alarm_type: myType, site: me.getValue('site') as string, first_ms: toMs(me.getValue('first_alarm_time') as string) }

    const combo = new GlideRecord(T_COMBO)
    combo.addActiveQuery()
    combo.addEncodedQuery('first_type=' + myType + '^ORsecond_type=' + myType)
    combo.query()
    while (combo.next()) {
        const rule = { first_type: combo.getValue('first_type') as string, second_type: combo.getValue('second_type') as string, window_minutes: parseInt(combo.getValue('window_minutes') as string, 10) || 15 }
        const otherType = rule.first_type === myType ? rule.second_type : rule.first_type
        const other = new GlideRecord(T_INCIDENT)
        other.addActiveQuery()
        other.addQuery('site', mine.site)
        other.addQuery('alarm_type', otherType)
        other.addQuery('coordinated', false)
        other.addQuery('sys_id', '!=', incidentId)
        other.orderByDesc('first_alarm_time')
        other.query()
        while (other.next()) {
            const theirs = { alarm_type: otherType, site: mine.site, first_ms: toMs(other.getValue('first_alarm_time') as string) }
            if (!comboMatches(rule, mine, theirs)) continue
            let parentId = (other.getValue('parent') as string) || (me.getValue('parent') as string)
            if (!parentId) parentId = createCoordinatedParent(combo, me, other)
            for (const child of [me, other]) {
                if (child.getValue('parent') !== parentId) {
                    child.setValue('parent', parentId)
                    child.setValue('work_notes', 'Part of coordinated intrusion ' + numberOf(parentId) + ' (rule: ' + combo.getValue('name') + ').')
                    child.update()
                }
            }
            recomputeParent(parentId)
            return parentId
        }
    }
    return ''
}

function createCoordinatedParent(combo: GlideRecord, a: GlideRecord, b: GlideRecord): string {
    const firstIsA = toMs(a.getValue('first_alarm_time') as string) <= toMs(b.getValue('first_alarm_time') as string)
    const first = firstIsA ? a : b, second = firstIsA ? b : a
    const p = new GlideRecord(T_INCIDENT)
    p.initialize()
    p.setValue('alarm_type', 'coordinated')
    p.setValue('coordinated', true)
    p.setValue('combo_rule', combo.getUniqueValue())
    p.setValue('site', a.getValue('site'))
    p.setValue('priority', combo.getValue('priority') || '1')
    p.setValue('priority_reason', 'Coordinated rule: ' + combo.getValue('name'))
    p.setValue('correlation_key', 'combo|' + combo.getUniqueValue() + '|' + a.getValue('site'))
    p.setValue('short_description', 'Coordinated Intrusion: ' + (ALARM_LABELS[first.getValue('alarm_type') as string] || '') + ' → ' +
        (ALARM_LABELS[second.getValue('alarm_type') as string] || '') + ' - ' + a.getDisplayValue('site'))
    p.setValue('description', 'Created automatically by SN Sentinel from coordinated rule "' + combo.getValue('name') + '".\n' +
        'Linked incidents: ' + first.getValue('number') + ', ' + second.getValue('number') + '.')
    const groupSite = new GlideRecord(T_SITE)
    if (groupSite.get(a.getValue('site') as string) && groupSite.getValue('support_group')) p.setValue('assignment_group', groupSite.getValue('support_group'))
    p.setValue('first_alarm_time', first.getValue('first_alarm_time'))
    p.setValue('last_alarm_time', laterOf(a.getValue('last_alarm_time') as string, b.getValue('last_alarm_time') as string))
    const id = p.insert()
    gs.info('SN Sentinel: coordinated intrusion {0} from {1} + {2}', p.getValue('number'), first.getValue('number'), second.getValue('number'))
    return id
}

function recomputeParent(parentId: string) {
    const parent = new GlideRecord(T_INCIDENT)
    if (!parent.get(parentId)) return
    const kids = new GlideRecord(T_INCIDENT)
    kids.addQuery('parent', parentId)
    kids.query()
    let count = 0, first = '', last = ''
    while (kids.next()) {
        count += parseInt(kids.getValue('alarm_count') as string, 10) || 0
        const f = kids.getValue('first_alarm_time') as string, l = kids.getValue('last_alarm_time') as string
        if (f && (!first || toMs(f) < toMs(first))) first = f
        if (l && (!last || toMs(l) > toMs(last))) last = l
    }
    parent.setValue('alarm_count', count)
    if (first) parent.setValue('first_alarm_time', first)
    if (last) parent.setValue('last_alarm_time', last)
    parent.update()
    refreshSummary(parentId)
}

/** Rebuilds the "Incident Summary" field from the data (rule-based; optional LLM rewrite). */
export function refreshSummary(incidentId: string): string {
    const inc = new GlideRecord(T_INCIDENT)
    if (!inc.get(incidentId)) return ''
    const site = new GlideRecord(T_SITE)
    site.get(inc.getValue('site') as string)
    const offset = parseInt(site.getValue('utc_offset') as string, 10) || 0
    const coordinated = inc.getValue('coordinated') === '1'
    const children: { number: string; alarm_type: string; where: string; alarm_count: number }[] = []
    if (coordinated) {
        const kids = new GlideRecord(T_INCIDENT)
        kids.addQuery('parent', incidentId)
        kids.orderBy('first_alarm_time')
        kids.query()
        while (kids.next()) {
            children.push({
                number: kids.getValue('number') as string, alarm_type: kids.getValue('alarm_type') as string,
                where: kids.getDisplayValue('device') || kids.getDisplayValue('site'), alarm_count: parseInt(kids.getValue('alarm_count') as string, 10) || 0,
            })
        }
    }
    const badges: { [b: string]: boolean } = {}
    if (inc.getValue('alarm_type') === 'invalid_badge') {
        const al = new GlideRecord(T_ALARM)
        al.addQuery('security_incident', incidentId)
        al.query()
        while (al.next()) {
            try { const b = JSON.parse(al.getValue('raw_payload') as string || '{}').badge_id; if (b) badges[b] = true } catch (e) { /* ignore */ }
        }
    }
    const text = buildSummary({
        alarm_type: coordinated ? 'coordinated' : (inc.getValue('alarm_type') as string),
        where: inc.getDisplayValue('device') || inc.getDisplayValue('site'),
        site: inc.getDisplayValue('site'),
        alarm_count: parseInt(inc.getValue('alarm_count') as string, 10) || 0,
        first_ms: toMs(inc.getValue('first_alarm_time') as string),
        last_ms: toMs(inc.getValue('last_alarm_time') as string),
        utc_offset: offset,
        priority: inc.getDisplayValue('priority'),
        priority_reason: inc.getValue('priority_reason') as string,
        distinct_badges: Object.keys(badges).length,
        escalated: String(inc.getValue('priority_reason') || '').indexOf('Escalated') === 0,
        children: children,
    })
    const finalText = maybeRewriteSummary(text)
    if (inc.getValue('summary') !== finalText) {
        inc.setValue('summary', finalText)
        inc.update()
    }
    return finalText
}

// ---------------------------------------------------------------------------
// helpers
// ---------------------------------------------------------------------------

function deviceIsFlapping(alarm: GlideRecord): boolean {
    const deviceId = alarm.getValue('device') as string
    const openFlap = new GlideRecord(T_MAINT)
    openFlap.addActiveQuery()
    openFlap.addQuery('device', deviceId)
    openFlap.addQuery('reason', 'flapping')
    openFlap.setLimit(1)
    openFlap.query()
    if (openFlap.hasNext()) return true

    const limit = parseInt(gs.getProperty('x_2362746_sentinel.flap.limit', String(FLAP_LIMIT)), 10) || FLAP_LIMIT
    const recent = new GlideRecord(T_ALARM)
    recent.addQuery('device', deviceId)
    recent.addQuery('event_time', '>=', shift(alarm.getValue('event_time') as string, -60 * FLAP_WINDOW_MINUTES))
    recent.addQuery('event_time', '<=', alarm.getValue('event_time') as string)
    recent.query()
    if (!isFlapping(recent.getRowCount(), limit)) return false

    const device = new GlideRecord(T_DEVICE)
    if (device.get(deviceId)) {
        openTaskFor(device, 'flapping', 'Device sent ' + recent.getRowCount() + ' alarms in ' + FLAP_WINDOW_MINUTES +
            ' minutes (limit ' + limit + '). Its alarms are suppressed until this task is closed. Check the sensor, wiring and configuration.')
    }
    return true
}

function suppress(alarm: GlideRecord, reason: string, message: string): IngestResult {
    alarm.setValue('state', 'suppressed')
    alarm.setValue('suppression_reason', reason)
    alarm.update()
    const r = result(alarm, 'none', '', message)
    r.suppression_reason = reason
    return r
}

function linkAlarm(alarm: GlideRecord, incidentId: string) {
    alarm.setValue('security_incident', incidentId)
    alarm.setValue('state', 'correlated')
    alarm.setValue('suppression_reason', '')
}

function result(alarm: GlideRecord, action: 'created' | 'attached' | 'none', incidentNumber: string, message?: string): IngestResult {
    if (action !== 'none') alarm.update()
    return {
        status: 'created',
        alarm: alarm.getValue('number') as string,
        alarm_sys_id: alarm.getUniqueValue(),
        state: alarm.getValue('state') as string,
        security_incident: incidentNumber || undefined,
        incident_action: action,
        message: resultMessage(action, message),
    }
}

function numberOf(incidentId: string): string {
    const g = new GlideRecord(T_INCIDENT)
    return g.get(incidentId) ? (g.getValue('number') as string) : ''
}

function parseEventTime(value: unknown): GlideDateTime {
    const gdt = new GlideDateTime()
    const s = normalizeTime(value)
    if (s) gdt.setValue(s)
    return gdt
}

function shift(value: string, seconds: number): string {
    const g = new GlideDateTime(value)
    g.addSeconds(seconds)
    return g.getValue()
}

function toMs(value: string): number {
    return value ? new GlideDateTime(value).getNumericValue() : 0
}

function laterOf(a: string, b: string): string {
    if (!a) return b
    return new GlideDateTime(a).compareTo(new GlideDateTime(b)) >= 0 ? a : b
}

function earliestEventTime(otherIds: string[], current: GlideRecord): string {
    let earliest = current.getValue('event_time') as string
    for (let i = 0; i < otherIds.length; i++) {
        const o = new GlideRecord(T_ALARM)
        if (o.get(otherIds[i])) {
            const t = o.getValue('event_time') as string
            if (t && new GlideDateTime(t).compareTo(new GlideDateTime(earliest)) < 0) earliest = t
        }
    }
    return earliest
}
