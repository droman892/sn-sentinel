/**
 * Pure device-health rules (no Glide APIs). Unit tests test them in Node.
 */

export const MISSED_BEATS_ALLOWED = 2

/** A device is overdue when it missed more than MISSED_BEATS_ALLOWED heartbeat intervals. */
export function isOverdue(lastHeartbeatMs: number, intervalSeconds: number, nowMs: number, missed = MISSED_BEATS_ALLOWED): boolean {
    const interval = intervalSeconds > 0 ? intervalSeconds : 300
    return nowMs - lastHeartbeatMs > interval * missed * 1000
}

/** Maintenance task priority from the site security level: critical/high sites get 2 (High). */
export function maintenancePriority(securityLevel: string): string {
    return securityLevel === 'critical' || securityLevel === 'high' ? '2' : '3'
}

/** The device status after a heartbeat. Maintenance is never changed by a heartbeat. */
export function statusAfterHeartbeat(previous: string, reported?: string): { status: string; recovered: boolean } {
    if (previous === 'maintenance') return { status: 'maintenance', recovered: false }
    const next = reported === 'degraded' ? 'degraded' : 'online'
    const recovered = (previous === 'offline' || previous === 'degraded') && next === 'online'
    return { status: next, recovered }
}

/** A heartbeat older than the last one we stored is late or replayed: ignore it (do not move time backwards). */
export function isStaleHeartbeat(beatMs: number, lastHeartbeatMs: number): boolean {
    return lastHeartbeatMs > 0 && beatMs < lastHeartbeatMs
}
