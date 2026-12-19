/**
 * Response playbook rules (pure: no Glide APIs, unit tested in Node).
 */

export const MAX_STEPS = 20
export const MAX_STEP_LENGTH = 255
export type StepState = 'pending' | 'done' | 'skipped'
export const STEP_STATES: StepState[] = ['pending', 'done', 'skipped']

/** Splits the playbook text into steps: one per line, numbering and bullets removed, blanks dropped. */
export function parseSteps(text: string): string[] {
    const out: string[] = []
    const lines = String(text || '').split(/\r?\n/)
    for (let i = 0; i < lines.length && out.length < MAX_STEPS; i++) {
        const clean = lines[i].replace(/^\s*(?:\d+[.)]|[-*•])\s*/, '').trim()
        if (clean) out.push(clean.length > MAX_STEP_LENGTH ? clean.substring(0, MAX_STEP_LENGTH - 1) + '…' : clean)
    }
    return out
}

export interface Progress { done: number; skipped: number; total: number; pct: number; complete: boolean }

/** Done and skipped steps both count as handled; pct = handled / total. */
export function progress(states: string[]): Progress {
    let done = 0, skipped = 0
    for (let i = 0; i < states.length; i++) {
        if (states[i] === 'done') done++
        else if (states[i] === 'skipped') skipped++
    }
    const total = states.length
    const handled = done + skipped
    return { done: done, skipped: skipped, total: total, pct: total ? Math.round((handled / total) * 100) : 0, complete: total > 0 && handled === total }
}

export function isStepState(s: unknown): s is StepState {
    return typeof s === 'string' && STEP_STATES.indexOf(s as StepState) >= 0
}

/** A skip must say why: an auditor needs the reason. */
export function validateChange(action: unknown, note: unknown): string {
    if (!isStepState(action)) return 'action must be one of: ' + STEP_STATES.join(', ')
    if (action === 'skipped' && !String(note || '').trim()) return 'a note is required to skip a step'
    if (String(note || '').length > 500) return 'note must be 500 characters or fewer'
    return ''
}

/** Work note text for the incident's activity stream. */
export function workNote(order: number, total: number, step: string, state: string, user: string, note: string): string {
    const verb = state === 'done' ? 'completed' : state === 'skipped' ? 'skipped' : 'reopened'
    let s = 'Playbook step ' + order + '/' + total + ' ' + verb + ' by ' + user + ': ' + step
    if (note) s += '\nNote: ' + note
    return s
}
