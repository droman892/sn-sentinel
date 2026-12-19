import React from 'react'
import { Kpis, AlarmTypeRow, ApiHealth, ago, listUrl } from '../services/api'

const REASONS: [string, string][] = [
    ['below_threshold', 'Below Threshold'], ['outside_schedule', 'Outside Schedule'],
    ['maintenance_window', 'Maintenance Window'], ['flapping', 'Device Flapping'],
]

interface Props { k: Kpis; types: AlarmTypeRow[]; reasons: { [r: string]: number }; health: ApiHealth }

/** Summary band (not a list): how raw alarms become a few incidents, by type, and how the API is doing. */
export default function SignalBand({ k, types, reasons, health }: Props) {
    const typeMax = Math.max(1, ...types.map((t) => t.total))
    const apiOk = health.errors_24h === 0
    return (
        <section className="band">
            <div className="band-part flow">
                <div className="band-title">Signal vs. Noise <span className="muted">Last 24h</span></div>
                <div className="flow-row">
                    <Step value={k.alarms_24h} label="Alarms Received" cls="s-in" />
                    <Arrow />
                    <Step value={k.suppressed_24h} label="Suppressed as Noise" cls="s-noise" />
                    <Arrow />
                    <Step value={k.incidents_created_24h} label="Incidents" cls="s-out" />
                    <Arrow />
                    <Step value={k.open_coordinated} label="Coordinated (Open)" cls="s-combo" />
                </div>
                <div className="reasons">
                    {REASONS.map(([r, l]) => (
                        <a key={r} className="reason" target="_blank" rel="noreferrer"
                            href={listUrl('x_2362746_sentinel_alarm', `state=suppressed^suppression_reason=${r}^sys_created_onRELATIVEGT@hour@ago@24`)}>
                            {l} <b>{reasons[r] || 0}</b>
                        </a>
                    ))}
                </div>
            </div>
            <div className="band-part types">
                <div className="band-title">By Alarm Type</div>
                {types.length === 0 && <div className="empty small">No alarms in the last 24 hours.</div>}
                {types.slice(0, 6).map((t) => (
                    <div className="type-row" key={t.type} title={`${t.correlated} correlated, ${t.suppressed} suppressed`}>
                        <div className="type-label">{t.label}</div>
                        <div className="type-track">
                            <div className="type-bar correlated" style={{ width: `${(t.correlated / typeMax) * 100}%` }} />
                            <div className="type-bar suppressed" style={{ width: `${(t.suppressed / typeMax) * 100}%` }} />
                        </div>
                        <div className="type-value">{t.total}</div>
                    </div>
                ))}
                <div className="legend"><span className="dot correlated" /> Correlated <span className="dot suppressed" /> Suppressed</div>
            </div>
            <div className="band-part api">
                <div className="band-title">
                    API Health <span className={`api-badge ${apiOk ? 'ok' : 'bad'}`}>{apiOk ? 'Healthy' : 'Errors'}</span>
                </div>
                <dl className="api-grid">
                    <div><dt>Alarms (15 min)</dt><dd>{health.alarms_15m}</dd></div>
                    <div><dt>API Calls (1 h)</dt><dd>{health.calls_1h}</dd></div>
                    <div><dt>Avg / Max Latency</dt><dd>{health.avg_ms_1h} / {health.max_ms_1h} ms</dd></div>
                    <div><dt>Errors (24 h)</dt><dd className={apiOk ? '' : 'tone-bad'}>{health.errors_24h}</dd></div>
                    <div className="wide"><dt>Last Call</dt><dd>{health.last_call ? `${ago(health.last_call)} · ${health.last_endpoint}` : 'No calls yet'}</dd></div>
                </dl>
                <a className="panel-link" href={listUrl('x_2362746_sentinel_ingest', 'ORDERBYDESCsys_created_on')} target="_blank" rel="noreferrer">Ingest Log ↗</a>
            </div>
        </section>
    )
}

function Step({ value, label, cls }: { value: number; label: string; cls: string }) {
    return <div className={`step ${cls}`}><div className="step-value">{value}</div><div className="step-label">{label}</div></div>
}
function Arrow() {
    return <div className="flow-arrow" aria-hidden="true">→</div>
}
