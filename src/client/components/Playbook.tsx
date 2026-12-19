import React, { useState } from 'react'
import { IncidentRow, StepRow, StepState, api, ago } from '../services/api'

/** The SOP checklist for one incident. Each change is saved at once; the server writes the audit trail. */
export default function Playbook({ row, onChanged }: { row: IncidentRow; onChanged: () => void }) {
    const [busy, setBusy] = useState('')
    const [error, setError] = useState('')
    const [skipping, setSkipping] = useState('')
    const [reason, setReason] = useState('')

    if (!row.steps || row.steps.length === 0) return <p className="muted small">No response playbook for this incident type.</p>

    async function change(step: StepRow, action: StepState, note = '') {
        setBusy(step.sys_id)
        setError('')
        try {
            await api.step(row.sys_id, step.sys_id, action, note)
            setSkipping('')
            setReason('')
            onChanged()
        } catch (e: any) {
            setError(e.message || 'Could not save the step.')
        } finally {
            setBusy('')
        }
    }

    const handled = row.steps.filter((s) => s.state !== 'pending').length
    const pct = Math.round((handled / row.steps.length) * 100)
    return (
        <section className="playbook" aria-label={`Response playbook for ${row.number}`}>
            <div className="playbook-head">
                <strong>{row.playbook || 'Response playbook'}</strong>
                <span className="muted small">{handled} of {row.steps.length} steps handled</span>
            </div>
            <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Playbook progress">
                <span style={{ width: `${pct}%` }} />
            </div>
            {error && <p className="form-error" role="alert">{error}</p>}
            <ol className="steps">
                {row.steps.map((s) => (
                    <li key={s.sys_id} className={`step step-${s.state}`}>
                        <label className="step-main">
                            <input type="checkbox" checked={s.state === 'done'} disabled={busy === s.sys_id || s.state === 'skipped'}
                                onChange={(e) => void change(s, e.target.checked ? 'done' : 'pending')} />
                            <span className="step-text">{s.step}</span>
                        </label>
                        <span className="step-meta muted small">
                            {s.state === 'pending' ? '' : `${s.state === 'done' ? 'Done' : 'Skipped'} by ${s.completed_by || '—'} · ${ago(s.completed_at)}`}
                            {s.note ? ` · “${s.note}”` : ''}
                        </span>
                        <span className="step-actions">
                            {s.state === 'pending' && skipping !== s.sys_id && (
                                <button className="link-button" onClick={() => { setSkipping(s.sys_id); setReason('') }}>Skip…</button>
                            )}
                            {s.state === 'skipped' && (
                                <button className="link-button" disabled={busy === s.sys_id} onClick={() => void change(s, 'pending')}>Undo Skip</button>
                            )}
                        </span>
                        {skipping === s.sys_id && (
                            <form className="skip-form" onSubmit={(e) => { e.preventDefault(); if (reason.trim()) void change(s, 'skipped', reason.trim()) }}>
                                <label className="sr-only" htmlFor={`skip-${s.sys_id}`}>Reason for skipping step {s.order}</label>
                                <input id={`skip-${s.sys_id}`} autoFocus placeholder="Reason (required)" value={reason} maxLength={500} onChange={(e) => setReason(e.target.value)} />
                                <button type="submit" className="ghost" disabled={!reason.trim() || busy === s.sys_id}>Skip Step</button>
                                <button type="button" className="link-button" onClick={() => setSkipping('')}>Cancel</button>
                            </form>
                        )}
                    </li>
                ))}
            </ol>
        </section>
    )
}
