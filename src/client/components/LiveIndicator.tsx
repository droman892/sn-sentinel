import React, { useEffect, useState } from 'react'
import { LinkState } from '../services/realtime'

interface Props { state: LinkState; syncCount: number; eventCount: number; lastEventMs: number; lastSyncMs: number; error: boolean }

const LABEL: { [k: string]: string } = { live: 'Live · Real-Time', connecting: 'Reconnecting…', polling: 'Live · Every 15s', error: 'Connection Lost' }

/**
 * "Is the app alive?" signal, in 3 layers:
 *  - a heartbeat trace that keeps moving while the dashboard is connected (flat line when it is not)
 *  - the pulsing circle: a slow pulse every 15 s (heartbeat sync) and a bright ripple for every real-time event
 *  - a short status label; the tooltip has the details
 */
export default function LiveIndicator({ state, syncCount, eventCount, lastEventMs, lastSyncMs, error }: Props) {
    const [, tick] = useState(0)
    useEffect(() => { const t = setInterval(() => tick((n) => n + 1), 1000); return () => clearInterval(t) }, [])
    const mode = error ? 'error' : state
    const since = (ms: number) => (ms ? Math.max(0, Math.round((Date.now() - ms) / 1000)) + 's ago' : 'none yet')
    const title = `${LABEL[mode]}\nChannel: ${state === 'live' ? 'ServiceNow record watcher (AMB)' : 'polling'}\n` +
        `Last real-time event: ${since(lastEventMs)} (${eventCount} this session)\nLast data sync: ${since(lastSyncMs)}`
    return (
        <div className={`live-indicator mode-${mode}`} title={title} role="status" aria-live="polite" aria-label={`Connection: ${LABEL[mode]}`}>
            <svg className="ecg" viewBox="0 0 120 24" aria-hidden="true">
                <path className="ecg-line" d="M0 12 H30 L36 12 L40 4 L45 20 L50 2 L55 16 L59 12 H90 L94 9 L98 12 H120" />
            </svg>
            <span className="live-text">{LABEL[mode]}</span>
            <span className="beacon" aria-hidden="true">
                <span key={'s' + syncCount} className="beacon-sync" />
                <span key={'e' + eventCount} className={eventCount ? 'beacon-event' : ''} />
                <span className="beacon-core" />
            </span>
        </div>
    )
}
