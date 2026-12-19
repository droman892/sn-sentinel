import { gs } from '@servicenow/glide'
import { runHealthCheck } from './health.ts'

/** Script Action: runs when the x_2362746_sentinel.health_check event fires (every 5 minutes). */
export function onHealthCheckEvent() {
    runHealthCheck()
}

/** UI Action "Run Health Check" on the Security Devices list. */
export function runHealthCheckFromList(current: any) {
    const r = runHealthCheck()
    gs.addInfoMessage('Health check complete: ' + r.checked + ' devices checked, ' + r.healthy + ' healthy, ' +
        r.newly_offline.length + ' newly offline, ' + r.tasks_created.length + ' maintenance task(s) created.')
}
