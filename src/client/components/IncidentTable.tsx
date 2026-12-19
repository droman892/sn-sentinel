import React, { useMemo, useState } from 'react'
import { IncidentRow, ago, recordUrl, listUrl } from '../services/api'
import Panel from './Panel'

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

export default function IncidentTable({ rows, total }: { rows: IncidentRow[]; total: number }) {
    const [open, setOpen] = useState<string>('')
    const ordered = useMemo(() => order(rows), [rows])
    const list = listUrl('x_2362746_sentinel_incident', 'active=true^ORDERBYpriority')
    return (
        <Panel
            className="incidents"
            title={<>Open Security Incidents <span className="muted">{total}</span></>}
            right={<a className="panel-link" href={list} target="_blank" rel="noreferrer">Open List ↗</a>}
            footer={<>Showing {rows.length} of {total} · <a href={list} target="_blank" rel="noreferrer">View All in ServiceNow ↗</a></>}
        >
            {rows.length === 0 ? (
                <div className="empty">No open incidents. All quiet.</div>
            ) : (
                <table className="grid">
                    <thead>
                        <tr><th>Pri</th><th>Number</th><th>Incident</th><th>Site</th><th className="num">Alarms</th><th>Age</th><th /></tr>
                    </thead>
                    <tbody>
                        {ordered.map(({ row: r, child }) => (
                            <React.Fragment key={r.sys_id}>
                                <tr className={`${r.coordinated ? 'row-combo' : ''} ${child ? 'row-child' : ''}`}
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
                                    <td className="muted nowrap">{ago(r.created)}</td>
                                    <td>
                                        {r.summary && (
                                            <button className="icon-button" title="Show the incident summary" aria-label="Show the incident summary"
                                                onClick={(e) => { e.stopPropagation(); setOpen(open === r.sys_id ? '' : r.sys_id) }}>
                                                {open === r.sys_id ? '▾' : '▸'}
                                            </button>
                                        )}
                                    </td>
                                </tr>
                                {open === r.sys_id && (
                                    <tr className="summary-row"><td colSpan={7}><pre className="summary">{r.summary}</pre></td></tr>
                                )}
                            </React.Fragment>
                        ))}
                    </tbody>
                </table>
            )}
        </Panel>
    )
}
