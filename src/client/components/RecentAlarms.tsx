import React, { useEffect, useMemo, useState } from 'react'
import { AlarmRow, SiteRow, ago, recordUrl, parseUtc, listUrl } from '../services/api'
import { ALARM_TYPE_OPTIONS, siteOptions } from '../services/filter-options'
import Panel from './Panel'

const STATE_LABEL: { [k: string]: string } = { new: 'New', correlated: 'Incident', suppressed: 'Noise', duplicate: 'Duplicate', closed: 'Closed' }
const REASON_LABEL: { [k: string]: string } = { below_threshold: 'Below Threshold', outside_schedule: 'Outside Schedule', maintenance_window: 'Maintenance Window', flapping: 'Device Flapping' }

// "Incident" covers alarms that are linked to an incident (open or closed).
const OUTCOMES: [string, string][] = [['all', 'All Outcomes'], ['incident', 'Incident'], ['noise', 'Noise']]
const outcomeOf = (r: AlarmRow) => (r.state === 'correlated' || r.state === 'closed' ? 'incident' : r.state === 'suppressed' ? 'noise' : 'other')

export default function RecentAlarms({ rows, sites: allSites }: { rows: AlarmRow[]; sites: SiteRow[] }) {
    const [site, setSite] = useState('all')
    const [outcome, setOutcome] = useState('all')
    const [type, setType] = useState('all')

    // Fixed lists: every site and every alarm type, not only those in the current rows. Alarms carry the site sys_id.
    const sites = useMemo(() => siteOptions(allSites, 'sys_id'), [allSites])
    const noData = rows.length === 0
    useEffect(() => { if (noData) { setSite('all'); setOutcome('all'); setType('all') } }, [noData])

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
            right={<>
                {filtered && <button className="link-button" onClick={() => { setSite('all'); setOutcome('all'); setType('all') }}>Clear Filters</button>}
                <a className="panel-link" href={list} target="_blank" rel="noreferrer">View All ↗</a>
            </>}
        >
            <div className="filters" title={noData ? 'No alarms to filter' : undefined}>
                <select value={site} onChange={(e) => setSite(e.target.value)} aria-label="Filter by Site" disabled={noData}>
                    <option value="all">All Sites</option>
                    {sites.map(([id, name]) => <option key={id} value={id}>{name || 'Unknown Site'}</option>)}
                </select>
                <select value={outcome} onChange={(e) => setOutcome(e.target.value)} aria-label="Filter by Outcome" disabled={noData}>
                    {OUTCOMES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
                <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Filter by Alarm Type" disabled={noData}>
                    <option value="all">All Alarm Types</option>
                    {ALARM_TYPE_OPTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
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
