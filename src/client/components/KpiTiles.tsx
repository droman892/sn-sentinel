import React from 'react'
import { Kpis, listUrl } from '../services/api'

interface TileProps { label: string; value: string | number; sub?: string; tone?: 'good' | 'bad' | 'warn' | 'neutral'; href?: string }

function Tile({ label, value, sub, tone = 'neutral', href }: TileProps) {
    const body = (
        <>
            <div className="kpi-label">{label}</div>
            <div className={`kpi-value tone-${tone}`}>{value}</div>
            {sub && <div className="kpi-sub">{sub}</div>}
        </>
    )
    return href ? <a className="kpi" href={href} target="_blank" rel="noreferrer">{body}</a> : <div className="kpi">{body}</div>
}

export default function KpiTiles({ k }: { k: Kpis }) {
    return (
        <section className="kpis">
            <Tile label="Noise Reduction (24h)" value={k.noise_reduction_pct + '%'} sub={`${k.alarms_24h} Alarms → ${k.incidents_created_24h} Incidents`} tone="good" />
            <Tile label="Alarms Received (24h)" value={k.alarms_24h} sub={`${k.suppressed_24h} Suppressed as Noise`} href={listUrl('x_2362746_sentinel_alarm', 'sys_created_onRELATIVEGT@hour@ago@24^ORDERBYDESCsys_created_on')} />
            <Tile label="Open Security Incidents" value={k.open_incidents} sub={`${k.open_critical} Critical · ${k.open_coordinated} Coordinated`} tone={k.open_critical > 0 ? 'bad' : k.open_incidents > 0 ? 'warn' : 'good'} href={listUrl('x_2362746_sentinel_incident', 'active=true^ORDERBYpriority')} />
            <Tile label="Devices Offline" value={`${k.devices_offline} / ${k.devices_total}`} sub={`${k.devices_degraded} Degraded`} tone={k.devices_offline > 0 ? 'bad' : 'good'} href={listUrl('x_2362746_sentinel_device', 'status=offline^ORstatus=degraded')} />
            <Tile label="Open Maintenance Tasks" sub="Device Repairs" value={k.open_maintenance} tone={k.open_maintenance > 0 ? 'warn' : 'good'} href={listUrl('x_2362746_sentinel_maint', 'active=true')} />
        </section>
    )
}
