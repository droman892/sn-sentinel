import React, { useEffect, useMemo, useState } from 'react'
import { IncidentRow, SiteRow, ago, recordUrl, listUrl } from '../services/api'
import { PRIORITY_OPTIONS, siteOptions } from '../services/filter-options'
import { filterIncidents, isFiltered, NO_FILTER, AGE_OPTIONS, IncidentFilter } from '../services/incident-filters'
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

export default function IncidentTable({ rows, total, sites: allSites }: { rows: IncidentRow[]; total: number; sites: SiteRow[] }) {
    const [f, setF] = useState<IncidentFilter>(NO_FILTER)
    const set = (k: keyof IncidentFilter) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value })
    // Fixed lists: every priority and every site, not only those in the current rows. Incidents carry the site name.
    const sites = useMemo(() => siteOptions(allSites, 'name'), [allSites])
    const noData = rows.length === 0
    useEffect(() => { if (noData) setF(NO_FILTER) }, [noData])
    const visible = useMemo(() => order(filterIncidents(rows, f)), [rows, f])
    const filtered = isFiltered(f)
    const open = (id: string) => window.open(recordUrl('x_2362746_sentinel_incident', id), '_blank')
    const list = listUrl('x_2362746_sentinel_incident', 'active=true^ORDERBYpriority')
    return (
        <Panel
            className="incidents"
            title={<>Open Security Incidents <span className="muted">{visible.length} of {total}</span></>}
            right={<>
                {filtered && <button className="link-button" onClick={() => setF(NO_FILTER)}>Clear Filters</button>}
                <a className="panel-link" href={list} target="_blank" rel="noreferrer">View All ↗</a>
            </>}
        >
            <div className="filters" title={noData ? 'No open incidents to filter' : undefined}>
                <input type="search" value={f.q} onChange={set('q')} placeholder="Number or Incident" aria-label="Filter by Number or Incident" disabled={noData} />
                <select value={f.priority} onChange={set('priority')} aria-label="Filter by Priority" disabled={noData}>
                    <option value="all">All Priorities</option>
                    {PRIORITY_OPTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
                <select value={f.site} onChange={set('site')} aria-label="Filter by Site" disabled={noData}>
                    <option value="all">All Sites</option>
                    {sites.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
                <select value={f.age} onChange={set('age')} aria-label="Filter by Age" disabled={noData}>
                    {AGE_OPTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
            </div>
            {rows.length === 0 ? (
                <div className="empty">No open incidents. All quiet.</div>
            ) : visible.length === 0 ? (
                <div className="empty">No incidents match these filters.</div>
            ) : (
                <table className="grid">
                    <thead>
                        <tr><th scope="col">Pri</th><th scope="col">Number</th><th scope="col">Incident</th><th scope="col">Site</th><th scope="col">Age</th></tr>
                    </thead>
                    <tbody>
                        {visible.map(({ row: r, child }) => (
                            <tr key={r.sys_id} className={`${r.coordinated ? 'row-combo' : ''} ${child ? 'row-child' : ''}`}
                                tabIndex={0} aria-label={`${r.number}, priority ${r.priority}: ${r.short_description}. Press Enter to open in ServiceNow.`}
                                onKeyDown={(e) => { if (e.key === 'Enter') open(r.sys_id) }}
                                onClick={() => open(r.sys_id)}>
                                <td><span className={`pri pri-${r.priority}`} title={r.priority_reason || r.priority_label}>P{r.priority}</span></td>
                                <td className="mono">{child ? '↳ ' : ''}{r.number}</td>
                                <td className="desc" title={r.summary || r.short_description}>
                                    {r.coordinated && <span className="tag combo">Coordinated</span>}
                                    {r.priority_reason.indexOf('Escalated') === 0 && <span className="tag esc">Escalated</span>}
                                    {r.short_description}
                                    {!child && r.parent && <span className="muted small"> · part of {r.parent}</span>}
                                </td>
                                <td>{r.site}</td>
                                <td className="muted nowrap">{ago(r.created)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </Panel>
    )
}
