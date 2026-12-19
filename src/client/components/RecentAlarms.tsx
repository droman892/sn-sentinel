import React, { useMemo, useState } from 'react'
import { AlarmRow, ago, recordUrl, parseUtc, listUrl } from '../services/api'
import Panel from './Panel'

const STATE_LABEL: { [k: string]: string } = { new: 'New', correlated: 'Incident', suppressed: 'Noise', duplicate: 'Duplicate', closed: 'Closed' }
const REASON_LABEL: { [k: string]: string } = { below_threshold: 'Below Threshold', outside_schedule: 'Outside Schedule', maintenance_window: 'Maintenance Window', flapping: 'Device Flapping' }

// "Incident" covers alarms that are linked to an incident (open or closed).
const OUTCOMES: [string, string][] = [['all', 'All Outcomes'], ['incident', 'Incident'], ['noise', 'Noise']]
const outcomeOf = (r: AlarmRow) => (r.state === 'correlated' || r.state === 'closed' ? 'incident' : r.state === 'suppressed' ? 'noise' : 'other')

export default function RecentAlarms({ rows }: { rows: AlarmRow[] }) {
    const [site, setSite] = useState('all')
    const [outcome, setOutcome] = useState('all')
    const [type, setType] = useState('all')

    const sites = useMemo(() => uniq(rows.map((r) => [r.site_id, r.site] as [string, string])), [rows])
    const types = useMemo(() => uniq(rows.map((r) => [r.alarm_type, r.type] as [string, string])), [rows])

    const visible = useMemo(() => rows
        .filter((r) => site === 'all' || r.site_id === site)
        .filter((r) => outcome === 'all' || outcomeOf(r) === outcome)
        .filter((r) => type === 'all' || r.alarm_type === type)
        .sort((a, b) => (parseUtc(b.event_time)?.getTime() || 0) - (parseUtc(a.event_time)?.getTime() || 0)),
    [rows, site, outcome, type])

    const filtered = site !== 'all' || outcome !== 'all' || type !== 'all'

    const list = listUrl('x_2362746_sentinel_alarm', 'ORDERBYDESCevent_time')
    return (
        <Panel
            className="feed-panel"
            title={<>Live Alarm Feed <span className="muted">{visible.length} of {rows.length}</span></>}
            right={filtered ? <button className="link-button" onClick={() => { setSite('all'); setOutcome('all'); setType('all') }}>Clear Filters</button> : undefined}
            footer={<>Latest {rows.length} alarms · <a href={list} target="_blank" rel="noreferrer">View All in ServiceNow ↗</a></>}
        >
            <div className="filters">
                <select value={site} onChange={(e) => setSite(e.target.value)} aria-label="Filter by Site">
                    <option value="all">All Sites</option>
                    {sites.map(([id, name]) => <option key={id} value={id}>{name || 'Unknown Site'}</option>)}
                </select>
                <select value={outcome} onChange={(e) => setOutcome(e.target.value)} aria-label="Filter by Outcome">
                    {OUTCOMES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
                <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Filter by Alarm Type">
                    <option value="all">All Alarm Types</option>
                    {types.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
            </div>
            {visible.length === 0 && <div className="empty">No alarms match these filters.</div>}
            <ul className="feed">
                {visible.map((r) => (
                    <li key={r.sys_id} tabIndex={0} role="link" aria-label={`${r.number} ${r.type} at ${r.site}, ${r.state}. Press Enter to open in ServiceNow.`}
                        onKeyDown={(e) => { if (e.key === 'Enter') window.open(recordUrl('x_2362746_sentinel_alarm', r.sys_id), '_blank') }}
                        onClick={() => window.open(recordUrl('x_2362746_sentinel_alarm', r.sys_id), '_blank')}>
                        <span className={`chip chip-${r.state}`} title={REASON_LABEL[r.suppression_reason] || ''}>{STATE_LABEL[r.state] || r.state}</span>
                        <div className="feed-main">
                            <div><b>{r.type}</b> <span className="muted">· {r.device || 'Unknown Device'}</span></div>
                            <div className="muted small">{r.number} · {r.site}{r.incident ? ` · ${r.incident}` : ''}{r.state === 'suppressed' && REASON_LABEL[r.suppression_reason] ? ` · ${REASON_LABEL[r.suppression_reason]}` : ''}</div>
                        </div>
                        <span className="muted small nowrap">{ago(r.event_time)}</span>
                    </li>
                ))}
            </ul>
        </Panel>
    )
}

function uniq(pairs: [string, string][]): [string, string][] {
    const seen = new Map<string, string>()
    for (const [k, v] of pairs) if (k && !seen.has(k)) seen.set(k, v)
    return Array.from(seen.entries()).sort((a, b) => a[1].localeCompare(b[1]))
}
