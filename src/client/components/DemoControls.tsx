import React, { useEffect, useRef, useState } from 'react'
import { api, SiteRow } from '../services/api'
import { scenarios, ALL_DEVICES, SILENT_DEVICES } from '../services/scenarios'
import { liveBatch, planHealth, LiveDevice, LIVE_INTERVAL_MS } from '../services/live'

interface Props { onDone: () => void; sites: SiteRow[] }

export default function DemoControls({ onDone, sites }: Props) {
    const [busy, setBusy] = useState('')
    const [log, setLog] = useState<string[]>([])
    const [live, setLive] = useState(false)
    const [ticks, setTicks] = useState(0)
    const add = (line: string) => setLog((l) => [line, ...l].slice(0, 8))

    // Latest device list for the live feed (the dashboard reloads in real time).
    const devices = useRef<LiveDevice[]>([])
    devices.current = sites.flatMap((s) => s.devices.map((d) => ({ device_id: d.device_id, device_type: d.device_type, site: s.name, status: d.status })))

    // Live feed: one batch now, then one every 10 s until stopped. Stops on the first error.
    useEffect(() => {
        if (!live) return
        let tick = 0
        let stopped = false
        const send = async () => {
            tick++
            setTicks(tick)
            const b = liveBatch(tick, devices.current)
            const h = planHealth(tick, devices.current)
            try {
                const r = b.alarms.length ? await api.postAlarms(b.alarms) : null
                const beats = h.recover.concat(h.heartbeat)
                if (beats.length) await api.postHeartbeats(beats.map((id) => ({ device_id: id })))
                if (h.silence.length) await api.outage(h.silence)
                const story = [b.story === 'background noise' && h.story ? '' : b.story, h.story].filter(Boolean).join('; ')
                if (!stopped) add(`● Live #${tick}: ${story}${r ? ` — ${r.summary.received} alarms → ${r.summary.incidents_created} new incident(s), ${r.summary.suppressed} suppressed` : ''}`)
            } catch (e: any) {
                if (!stopped) { add(`✖ Live Feed stopped: ${e.message}`); setLive(false) }
            }
        }
        void send()
        const t = setInterval(() => void send(), LIVE_INTERVAL_MS)
        return () => { stopped = true; clearInterval(t) }
    }, [live])

    const run = async (name: string, fn: () => Promise<string>) => {
        setBusy(name)
        try { add(await fn()) } catch (e: any) { add(`✖ ${name}: ${e.message}`) } finally { setBusy(''); onDone() }
    }

    const sendAlarms = (label: string, batch: object[]) => run(label, async () => {
        const r = await api.postAlarms(batch)
        return `✔ ${label}: ${r.summary.received} alarms → ${r.summary.incidents_created} new incident(s), ${r.summary.incidents_updated} updated, ${r.summary.suppressed} suppressed`
    })

    const outage = () => run('Device Outage', async () => {
        await api.postHeartbeats(ALL_DEVICES.map((d) => ({ device_id: d })))
        const r = (await api.outage(SILENT_DEVICES)).health_check
        return `✔ Device Outage: ${r.healthy} healthy, offline: ${r.newly_offline.join(', ') || 'none'}, tasks: ${r.tasks_created.join(', ') || 'none'}`
    })

    const recover = () => run('Devices Recover', async () => {
        const r = await api.postHeartbeats(SILENT_DEVICES.map((d) => ({ device_id: d })))
        return `✔ Devices Recover: ${r.summary.recovered} recovered, maintenance tasks closed`
    })

    const reset = () => {
        if (!window.confirm('Reset the demo?\n\nThis permanently deletes ALL alarm events, security incidents and maintenance tasks, and any TEST- devices. Sites, devices and rules are kept.')) return
        void run('Reset Demo', async () => {
            const r = await api.resetDemo()
            const d = r.deleted
            return `✔ Reset Demo: deleted ${d.alarms} alarms, ${d.incidents} incidents, ${d.maintenance_tasks} tasks, ${d.test_devices} test devices; ${r.devices_reset} devices online`
        })
    }

    const history = () => run('Load Sample History', async () => {
        const r = await api.loadHistory()
        return `✔ Load Sample History: ${r.alarms} alarms → ${r.incidents_created} incidents (${r.incidents_closed} closed), ${r.suppressed} suppressed, offline: ${r.devices_offline.join(', ') || 'none'}`
    })

    const buttons: [string, () => void][] = [
        ['1. Normal Day (Noise)', () => sendAlarms('Normal Day', scenarios.noise())],
        ['2. Dock Door Held Open', () => sendAlarms('Dock Door', scenarios.dock())],
        ['3. Data Center Attack', () => sendAlarms('Data Center Attack', scenarios.attack())],
        ['4. Device Outage', outage],
        ['5. Devices Recover', recover],
    ]
    const toggleLive = () => {
        if (live) add(`■ Live Feed stopped after ${ticks} batch(es)`)
        else add('▶ Live Feed started: a batch every 10 seconds. Click again to stop.')
        setLive(!live)
    }

    return (
        <div className="panel demo">
            <div className="panel-title">Demo Controls <span className="muted">Admin Only · Sends Events Through the Integration API</span></div>
            <div className="demo-buttons">
                {buttons.map(([label, fn]) => (
                    <button key={label} disabled={!!busy} onClick={fn}>{busy && label.includes(busy.split(' ')[0]) ? 'Sending…' : label}</button>
                ))}
                <button className={live ? 'live-on' : ''} onClick={toggleLive} aria-pressed={live}
                    title="Sends a small batch of sample alarms every 10 seconds; a new incident appears about every 20 seconds">
                    {live ? <><span className="live-dot" aria-hidden="true" /> Stop Live Feed · #{ticks}</> : '6. Start Live Feed (Every 10s)'}
                </button>
                <button className="secondary" disabled={!!busy} onClick={history}>{busy === 'Load Sample History' ? 'Loading… (about 10s)' : 'Load Sample History'}</button>
                <button className="danger" disabled={!!busy} onClick={reset}>Reset Demo</button>
            </div>
            {log.length > 0 && <ul className="demo-log" aria-live="polite">{log.map((l, i) => <li key={i} className={l.startsWith('✖') ? 'tone-bad' : ''}>{l}</li>)}</ul>}
        </div>
    )
}
