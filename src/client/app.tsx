import React, { useCallback, useEffect, useRef, useState } from 'react'
import { api, Dashboard } from './services/api'
import { watch, LinkState } from './services/realtime'
import KpiTiles from './components/KpiTiles'
import SignalBand from './components/SignalBand'
import IncidentTable from './components/IncidentTable'
import SiteHealth from './components/SiteHealth'
import RecentAlarms from './components/RecentAlarms'
import DemoControls from './components/DemoControls'
import LiveIndicator from './components/LiveIndicator'
import ThemeToggle from './components/ThemeToggle'
import './app.css'

const HEARTBEAT_MS = 15000 // slow sync + pulse, even when real-time is on
const DEBOUNCE_MS = 700    // many record events in one batch → one reload

export default function App() {
    const [data, setData] = useState<Dashboard | null>(null)
    const [error, setError] = useState('')
    const [link, setLink] = useState<LinkState>('connecting')
    const [syncCount, setSyncCount] = useState(0)
    const [eventCount, setEventCount] = useState(0)
    const [lastEventMs, setLastEventMs] = useState(0)
    const [lastSyncMs, setLastSyncMs] = useState(0)
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

    const load = useCallback(async () => {
        try {
            setData(await api.dashboard())
            setError('')
            setLastSyncMs(Date.now())
        } catch (e: any) {
            setError(e.message || 'Could not load the dashboard.')
        }
    }, [])

    useEffect(() => {
        void load()
        // Real-time: reload shortly after any change to alarms, incidents, devices or tasks.
        const watcher = watch(() => {
            setEventCount((n) => n + 1)
            setLastEventMs(Date.now())
            if (timer.current) clearTimeout(timer.current)
            timer.current = setTimeout(() => void load(), DEBOUNCE_MS)
        })
        // Heartbeat: a sync every 15 s keeps "x ago" labels and time windows fresh, and drives the pulse.
        const beat = setInterval(() => {
            setLink(watcher.state())
            setSyncCount((n) => n + 1)
            void load()
        }, HEARTBEAT_MS)
        const status = setInterval(() => setLink(watcher.state()), 2000)
        setLink(watcher.state())
        return () => { watcher.stop(); clearInterval(beat); clearInterval(status); if (timer.current) clearTimeout(timer.current) }
    }, [load])

    return (
        <div className="app">
            <a className="skip-link" href="#main">Skip to the dashboard</a>
            <header className="top">
                <div className="brand">
                    <span className="logo" aria-hidden="true">◆</span>
                    <div>
                        <h1 className="title">SN Sentinel</h1>
                        <div className="subtitle">Physical Security Operations · Built on ServiceNow</div>
                    </div>
                </div>
                <div className="top-right">
                    <LiveIndicator state={link} syncCount={syncCount} eventCount={eventCount} lastEventMs={lastEventMs} lastSyncMs={lastSyncMs} error={!!error} />
                    <ThemeToggle />
                    <button className="ghost" onClick={() => void load()}>Refresh</button>
                </div>
            </header>

            {error && <div className="error" role="alert">⚠ {error}</div>}
            {!data && !error && <div className="loading" role="status">Loading SOC Dashboard…</div>}

            {data && (
                <main id="main" tabIndex={-1}>
                    <KpiTiles k={data.kpis} />
                    <SignalBand k={data.kpis} types={data.alarms_by_type} reasons={data.suppression_reasons || {}} health={data.api_health} />
                    <div className="row two equal">
                        <IncidentTable rows={data.open_incidents} total={data.totals.open_incidents} mttaMinutes={data.mtta_minutes} onChanged={() => void load()} />
                        <RecentAlarms rows={data.recent_alarms} />
                    </div>
                    <SiteHealth sites={data.sites} totalDevices={data.totals.devices} />
                    {data.is_admin && <DemoControls onDone={() => void load()} />}
                </main>
            )}
        </div>
    )
}
