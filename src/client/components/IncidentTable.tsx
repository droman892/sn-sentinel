import React, { useMemo, useState } from 'react'
import { IncidentRow, ago, recordUrl, listUrl } from '../services/api'
import Panel from './Panel'
import Playbook from './Playbook'

function mtta(m: number): string {
    if (m < 0) return '—'
    return m < 60 ? `${m}m` : `${Math.floor(m / 60)}h ${m % 60}m`
}

/** Coordinated parents first, each followed by its children; then the rest by priority. */
function order(rows: IncidentRow[]): { row: IncidentRow; child: boolean }[] {
    const ids = new Set(rows.map((r) => r.sys_id))
    const out: { row: IncidentRow; child: boolean }[] = []
    for (const p of rows.filter((r) => r.coordinated)) {
        out.push({ row: p, child: false })
        for (const c of rows.filter((r) => r.parent_sys_id === p.sys_id)) out.push({ row: c, child: true })
    }
    for (const r of rows) if (!r.coordinated && !(r.parent_sys_id && ids.has(r.parent_sys_id))) out.push({ row: r, child: false })
    return out
}

export default function IncidentTable({ rows, total, mttaMinutes, onChanged }: { rows: IncidentRow[]; total: number; mttaMinutes: number; onChanged: () => void }) {
    const [open, setOpen] = useState<string>('')
    const ordered = useMemo(() => order(rows), [rows])
    const list = listUrl('x_2362746_sentinel_incident', 'active=true^ORDERBYpriority')
    return (
        <Panel
            className="incidents"
            title={<>Open Security Incidents <span className="muted">{total}</span></>}
            right={<a className="panel-link" href={list} target="_blank" rel="noreferrer">Open List ↗</a>}
            footer={<>Showing {rows.length} of {total} · <span title="Mean time from the first alarm to the first playbook step, incidents of the last 24 hours">Avg. Time to Acknowledge <strong>{mtta(mttaMinutes)}</strong></span> · <a href={list} target="_blank" rel="noreferrer">View All in ServiceNow ↗</a></>}
        >
            {rows.length === 0 ? (
                <div className="empty">No open incidents. All quiet.</div>
            ) : (
                <table className="grid">
                    <thead>
                        <tr><th scope="col">Pri</th><th scope="col">Number</th><th scope="col">Incident</th><th scope="col">Site</th><th scope="col" className="num">Alarms</th><th scope="col">Steps</th><th scope="col">Age</th><th scope="col"><span className="sr-only">Details</span></th></tr>
                    </thead>
                    <tbody>
                        {ordered.map(({ row: r, child }) => (
                            <React.Fragment key={r.sys_id}>
                                <tr className={`${r.coordinated ? 'row-combo' : ''} ${child ? 'row-child' : ''}`}
                                    tabIndex={0} aria-label={`${r.number}, priority ${r.priority}: ${r.short_description}. Press Enter to open in ServiceNow.`}
                                    onKeyDown={(e) => { if (e.key === 'Enter' && e.target === e.currentTarget) window.open(recordUrl('x_2362746_sentinel_incident', r.sys_id), '_blank') }}
                                    onClick={() => window.open(recordUrl('x_2362746_sentinel_incident', r.sys_id), '_blank')}>
                                    <td><span className={`pri pri-${r.priority}`} title={r.priority_reason || r.priority_label}>P{r.priority}</span></td>
                                    <td className="mono">{child ? '↳ ' : ''}{r.number}</td>
                                    <td className="desc" title={r.short_description}>
                                        {r.coordinated && <span className="tag combo">Coordinated</span>}
                                        {r.priority_reason.indexOf('Escalated') === 0 && <span className="tag esc">Escalated</span>}
                                        {r.short_description}
                                        {!child && r.parent && <span className="muted small"> · part of {r.parent}</span>}
                                    </td>
                                    <td>{r.site}</td>
                                    <td className="num"><span className="count">{r.alarm_count}</span></td>
                                    <td className="nowrap">
                                        {r.steps_total > 0
                                            ? <span className={`steps-pill ${r.steps_done === r.steps_total ? 'complete' : r.steps_done === 0 ? 'new' : ''}`}
                                                title={r.steps_done === 0 ? 'Not acknowledged yet' : `${r.steps_done} of ${r.steps_total} playbook steps handled`}>
                                                {r.steps_done}/{r.steps_total}
                                            </span>
                                            : <span className="muted">—</span>}
                                    </td>
                                    <td className="muted nowrap">{ago(r.created)}</td>
                                    <td>
                                        {(r.summary || r.steps_total > 0) && (
                                            <button className="icon-button" aria-expanded={open === r.sys_id} aria-controls={`detail-${r.sys_id}`}
                                                title="Show the summary and the response playbook" aria-label={`Show the summary and the response playbook for ${r.number}`}
                                                onClick={(e) => { e.stopPropagation(); setOpen(open === r.sys_id ? '' : r.sys_id) }}>
                                                {open === r.sys_id ? '▾' : '▸'}
                                            </button>
                                        )}
                                    </td>
                                </tr>
                                {open === r.sys_id && (
                                    <tr className="summary-row" id={`detail-${r.sys_id}`}>
                                        <td colSpan={8}>
                                            <div className="detail">
                                                {r.summary && <pre className="summary">{r.summary}</pre>}
                                                <Playbook row={r} onChanged={onChanged} />
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </React.Fragment>
                        ))}
                    </tbody>
                </table>
            )}
        </Panel>
    )
}
