import { gs, GlideRecord, GlideDateTime } from '@servicenow/glide'
import { parseSteps, progress, workNote, validateChange } from './rules.ts'

const T_PLAYBOOK = 'x_2362746_sentinel_playbook'
const T_STEP = 'x_2362746_sentinel_rstep'
const T_INCIDENT = 'x_2362746_sentinel_incident'

/** The active playbook for an incident type (lowest order wins), or null. */
export function findPlaybook(alarmType: string): GlideRecord | null {
    if (!alarmType) return null
    const pb = new GlideRecord(T_PLAYBOOK)
    pb.addQuery('active', true)
    pb.addQuery('alarm_type', alarmType)
    pb.orderBy('order')
    pb.setLimit(1)
    pb.query()
    return pb.next() ? pb : null
}

/**
 * Business rule (after insert, Security Incident): copies the matching playbook's steps onto the new
 * incident as Response Step records, so the operator gets a checklist the moment the incident opens.
 */
export function attachPlaybook(current: GlideRecord) {
    const pb = findPlaybook(current.getValue('alarm_type') as string)
    if (!pb) return
    const steps = parseSteps(pb.getValue('steps') as string)
    if (steps.length === 0) return
    for (let i = 0; i < steps.length; i++) {
        const s = new GlideRecord(T_STEP)
        s.initialize()
        s.setValue('security_incident', current.getUniqueValue())
        s.setValue('playbook', pb.getUniqueValue())
        s.setValue('order', i + 1)
        s.setValue('step', steps[i])
        s.setValue('state', 'pending')
        s.insert()
    }
    // Update the counters on a fresh copy: "current" must not be updated in an after rule.
    const inc = new GlideRecord(T_INCIDENT)
    if (inc.get(current.getUniqueValue())) {
        inc.setValue('playbook', pb.getUniqueValue())
        inc.setValue('steps_total', steps.length)
        inc.setValue('steps_done', 0)
        inc.setValue('work_notes', 'Response playbook attached: ' + pb.getValue('name') + ' (' + steps.length + ' steps).')
        inc.update()
    }
}

/**
 * Business rule (before update, Response Step): stamps who handled the step and when.
 * The same rules as the REST route apply to edits in the form or list: a skip needs a note.
 */
export function stampStep(current: GlideRecord, previous: GlideRecord) {
    const state = current.getValue('state')
    if (state === previous.getValue('state')) return
    const invalid = validateChange(state, current.getValue('note'))
    if (invalid) {
        gs.addErrorMessage('Response step not saved: ' + invalid + '.')
        current.setAbortAction(true)
        return
    }
    if (state === 'done' || state === 'skipped') {
        current.setValue('completed_by', gs.getUserID())
        current.setValue('completed_at', new GlideDateTime().getValue())
    } else {
        current.setValue('completed_by', '')
        current.setValue('completed_at', '')
    }
}

/**
 * Business rule (after update, Response Step): refreshes the incident's progress counters, sets
 * Acknowledged At on the first handled step (MTTA), and writes the audit trail to the work notes.
 */
export function rollUpStep(current: GlideRecord, previous: GlideRecord) {
    if (current.getValue('state') === previous.getValue('state')) return
    const incidentId = current.getValue('security_incident') as string
    const states: string[] = []
    const all = new GlideRecord(T_STEP)
    all.addQuery('security_incident', incidentId)
    all.query()
    while (all.next()) states.push(all.getValue('state') as string)
    const p = progress(states)

    const inc = new GlideRecord(T_INCIDENT)
    if (!inc.get(incidentId)) return
    inc.setValue('steps_total', p.total)
    inc.setValue('steps_done', p.done + p.skipped)
    if (!inc.getValue('acknowledged_at') && p.done + p.skipped > 0) inc.setValue('acknowledged_at', new GlideDateTime().getValue())
    let note = workNote(parseInt(current.getValue('order') as string, 10) || 0, p.total, current.getValue('step') as string,
        current.getValue('state') as string, gs.getUserDisplayName(), (current.getValue('note') as string) || '')
    if (p.complete) note += '\nAll ' + p.total + ' playbook steps are handled. The incident is ready to close.'
    inc.setValue('work_notes', note)
    inc.update()
}

export interface StepRow { sys_id: string; order: number; step: string; state: string; completed_by: string; completed_at: string; note: string }

/** Changes one step (REST + dashboard). Returns an error message, or the incident's new progress. */
export function changeStep(incidentId: string, stepId: string, action: unknown, note: unknown): { error?: string; status?: number; steps_done?: number; steps_total?: number; acknowledged_at?: string } {
    const invalid = validateChange(action, note)
    if (invalid) return { error: invalid, status: 400 }
    const s = new GlideRecord(T_STEP)
    if (!s.get(stepId) || s.getValue('security_incident') !== incidentId) return { error: 'step not found on this incident', status: 404 }
    const inc = new GlideRecord(T_INCIDENT)
    if (!inc.get(incidentId)) return { error: 'incident not found', status: 404 }
    if (inc.getValue('active') !== '1' && action !== 'pending') return { error: 'the incident is closed', status: 409 }
    s.setValue('state', String(action))
    s.setValue('note', String(note || ''))
    s.update()
    const after = new GlideRecord(T_INCIDENT)
    after.get(incidentId)
    return {
        steps_done: parseInt(after.getValue('steps_done') as string, 10) || 0,
        steps_total: parseInt(after.getValue('steps_total') as string, 10) || 0,
        acknowledged_at: (after.getValue('acknowledged_at') as string) || '',
    }
}

/** Steps for many incidents in one query (dashboard). */
export function stepsFor(incidentIds: string[]): { [incidentId: string]: StepRow[] } {
    const out: { [k: string]: StepRow[] } = {}
    if (incidentIds.length === 0) return out
    const s = new GlideRecord(T_STEP)
    s.addQuery('security_incident', 'IN', incidentIds.join(','))
    s.orderBy('order')
    s.query()
    while (s.next()) {
        const id = s.getValue('security_incident') as string
        if (!out[id]) out[id] = []
        out[id].push({
            sys_id: s.getUniqueValue(),
            order: parseInt(s.getValue('order') as string, 10) || 0,
            step: s.getValue('step') as string,
            state: s.getValue('state') as string,
            completed_by: s.getValue('completed_by') ? s.getDisplayValue('completed_by') : '',
            completed_at: (s.getValue('completed_at') as string) || '',
            note: (s.getValue('note') as string) || '',
        })
    }
    return out
}
