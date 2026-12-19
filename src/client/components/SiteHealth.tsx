import React from 'react'
import { SiteRow, ago, recordUrl, listUrl } from '../services/api'
import Panel from './Panel'

const STATE_NAME: { [k: string]: string } = { CA: 'California', IN: 'Indiana', NC: 'North Carolina', TX: 'Texas' }
const STATUS_LABEL: { [k: string]: string } = { online: 'Online', offline: 'Offline', degraded: 'Degraded', maintenance: 'Maintenance' }

/** Compact site grid: one card per site, one dot per device (hover for details, click to open). */
export default function SiteHealth({ sites, totalDevices }: { sites: SiteRow[]; totalDevices: number }) {
    const offline = sites.reduce((n, s) => n + s.devices.filter((d) => d.status === 'offline').length, 0)
    const states = Array.from(new Set(sites.map((s) => s.state))).sort()
    return (
        <Panel
            className="sites-panel"
            title={<>Sites and Device Health <span className="muted">{sites.length} Sites · {totalDevices} Devices · {offline} Offline</span></>}
            right={<span className="legend"><span className="status status-online" /> Online <span className="status status-degraded" /> Degraded <span className="status status-offline" /> Offline <span className="status status-maintenance" /> Maintenance</span>}
            footer={<><a href={listUrl('x_2362746_sentinel_site')} target="_blank" rel="noreferrer">All Sites ↗</a> · <a href={listUrl('x_2362746_sentinel_device', 'status=offline^ORstatus=degraded')} target="_blank" rel="noreferrer">Offline Devices ↗</a></>}
        >
            <div className="state-columns">
            {states.map((st) => (
                <div className="state-group" key={st}>
                    <div className="state-label">{STATE_NAME[st] || st}</div>
                    <div className="site-grid">
                        {sites.filter((s) => s.state === st).map((s) => {
                            const down = s.devices.filter((d) => d.status === 'offline').length
                            return (
                                <div className={`site-card ${down ? 'site-alert' : ''}`} key={s.sys_id}>
                                    <div className="site-head">
                                        <a href={recordUrl('x_2362746_sentinel_site', s.sys_id)} target="_blank" rel="noreferrer" className="site-name" title={s.name}>{s.name}</a>
                                        <span className={`level level-${s.security_level}`} title={`Security level ${s.security_level} · risk score ${s.risk_score}`}>{s.security_level}</span>
                                    </div>
                                    <div className="site-stats">
                                        <span><b>{s.open_incidents}</b> Open</span>
                                        <span><b>{s.alarms_24h}</b> Alarms</span>
                                        <span title="Risk score (0-100)">Risk <b>{s.risk_score}</b></span>
                                        {down > 0 && <span className="tone-bad"><b>{down}</b> Offline</span>}
                                    </div>
                                    <div className="device-dots">
                                        {s.devices.map((d) => (
                                            <a key={d.sys_id} className={`dev-dot status-${d.status}`} href={recordUrl('x_2362746_sentinel_device', d.sys_id)} target="_blank" rel="noreferrer"
                                                title={`${d.name} (${d.device_id})\n${d.type} · ${d.location}\n${STATUS_LABEL[d.status] || d.status} · last heartbeat ${ago(d.last_heartbeat)}`} />
                                        ))}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            ))}
            </div>
        </Panel>
    )
}
