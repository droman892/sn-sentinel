import { gs, GlideRecord, GlideDateTime } from '@servicenow/glide'
import { MISSED_BEATS_ALLOWED, maintenancePriority, statusAfterHeartbeat, isStaleHeartbeat } from './rules.ts'

/**
 * SN Sentinel - Device Health module.
 *
 * Devices send a heartbeat every N seconds (heartbeat_interval on the device).
 * The health check marks a device "offline" when it misses 2 heartbeats in a row,
 * and opens one Device Maintenance Task for it.
 * When the device sends a heartbeat again, it goes back "online" and its open
 * maintenance task closes automatically with a work note.
 */

const T_DEVICE = 'x_2362746_sentinel_device'
const T_SITE = 'x_2362746_sentinel_site'
const T_MAINT = 'x_2362746_sentinel_maint'
const TASK_CLOSED_COMPLETE = '3'

export interface HeartbeatPayload {
    device_id?: string
    timestamp?: string
    status?: string
}

export interface HeartbeatResult {
    device_id: string
    status: 'ok' | 'recovered' | 'rejected' | 'stale'
    device_status?: string
    message?: string
}

export interface HealthCheckResult {
    checked: number
    healthy: number
    newly_offline: string[]
    still_offline: number
    tasks_created: string[]
}

export function recordHeartbeat(payload: HeartbeatPayload): HeartbeatResult {
    const deviceId = payload && payload.device_id ? String(payload.device_id) : ''
    if (!deviceId) return { device_id: '', status: 'rejected', message: 'device_id is required.' }

    const device = new GlideRecord(T_DEVICE)
    if (!device.get('device_id', deviceId)) {
        return { device_id: deviceId, status: 'rejected', message: 'Unknown device_id.' }
    }

    const beatTime = parseTime(payload.timestamp)
    const last = device.getValue('last_heartbeat') as string
    if (last && isStaleHeartbeat(beatTime.getNumericValue(), new GlideDateTime(last).getNumericValue())) {
        return { device_id: deviceId, status: 'stale', device_status: device.getValue('status') as string, message: 'Heartbeat is older than the last one received; ignored.' }
    }
    const previousStatus = device.getValue('status') as string
    device.setValue('last_heartbeat', beatTime.getValue())

    // A device can report itself degraded (for example: camera storage full).
    const next = statusAfterHeartbeat(previousStatus, payload.status)
    const recovered = next.recovered
    device.setValue('status', next.status)
    device.update()

    if (recovered) closeOpenTasks(device, beatTime)

    return {
        device_id: deviceId,
        status: recovered ? 'recovered' : 'ok',
        device_status: device.getValue('status') as string,
    }
}

/**
 * Demo mode keep-alive. No real devices are connected, so this simulates the fleet:
 * every healthy device (online, not overdue) gets a fresh heartbeat.
 * A device that went silent (overdue) is not revived: it goes offline and stays offline
 * until it sends a heartbeat again. Note: if the instance sleeps (PDI), all devices become
 * overdue; use Reset Demo to bring them back.
 */
function demoKeepAlive(now: GlideDateTime): number {
    if (gs.getProperty('x_2362746_sentinel.demo_mode', 'false') !== 'true') return 0
    let n = 0
    const device = new GlideRecord(T_DEVICE)
    device.addQuery('status', 'IN', 'online,degraded')
    device.addNotNullQuery('last_heartbeat')
    device.query()
    while (device.next()) {
        // A device that is already overdue "went silent" (for example in the outage demo). Do not revive it.
        const interval = parseInt(device.getValue('heartbeat_interval') as string, 10) || 300
        const deadline = new GlideDateTime(device.getValue('last_heartbeat') as string)
        deadline.addSeconds(interval * MISSED_BEATS_ALLOWED)
        if (deadline.compareTo(now) < 0) continue
        device.setValue('last_heartbeat', now.getValue())
        device.update()
        n++
    }
    return n
}

export function runHealthCheck(): HealthCheckResult {
    const result: HealthCheckResult = { checked: 0, healthy: 0, newly_offline: [], still_offline: 0, tasks_created: [] }
    const now = new GlideDateTime()
    demoKeepAlive(now)

    const device = new GlideRecord(T_DEVICE)
    device.addQuery('status', '!=', 'maintenance')
    device.addNotNullQuery('last_heartbeat') // never-seen devices are not judged
    device.query()

    while (device.next()) {
        result.checked++
        const interval = parseInt(device.getValue('heartbeat_interval') as string, 10) || 300
        const deadline = new GlideDateTime(device.getValue('last_heartbeat') as string)
        deadline.addSeconds(interval * MISSED_BEATS_ALLOWED)

        if (deadline.compareTo(now) >= 0) {
            result.healthy++
            continue
        }

        if (device.getValue('status') === 'offline') {
            result.still_offline++
        } else {
            device.setValue('status', 'offline')
            device.update()
            result.newly_offline.push(device.getValue('device_id') as string)
        }

        const task = openTaskFor(device, 'offline')
        if (task) result.tasks_created.push(task)
    }

    gs.info('SN Sentinel health check: {0} checked, {1} newly offline, {2} tasks created',
        String(result.checked), String(result.newly_offline.length), String(result.tasks_created.length))
    return result
}

// ---------- helpers ----------

/**
 * Demo/test helper: make devices "go silent" by moving their last heartbeat back. Real devices go silent by
 * not sending heartbeats; this simulates that without accepting old heartbeats through the API.
 */
export function simulateSilence(deviceIds: string[], minutesAgo: number): string[] {
    const done: string[] = []
    const when = new GlideDateTime()
    when.addSeconds(-60 * minutesAgo)
    for (let i = 0; i < deviceIds.length; i++) {
        const d = new GlideRecord(T_DEVICE)
        if (!d.get('device_id', deviceIds[i])) continue
        if (d.getValue('status') === 'offline') d.setValue('status', 'online')
        d.setValue('last_heartbeat', when.getValue())
        d.update()
        done.push(deviceIds[i])
    }
    return done
}

/** Creates a maintenance task unless the device already has an open one. Returns the new task number, or ''. */
export function openTaskFor(device: GlideRecord, reason: string, description?: string): string {
    const existing = new GlideRecord(T_MAINT)
    existing.addActiveQuery()
    existing.addQuery('device', device.getUniqueValue())
    existing.addQuery('reason', reason)
    existing.setLimit(1)
    existing.query()
    if (existing.hasNext()) return ''

    const site = new GlideRecord(T_SITE)
    const hasSite = site.get(device.getValue('site') as string)
    const level = hasSite ? (site.getValue('security_level') as string) : 'medium'

    const task = new GlideRecord(T_MAINT)
    task.initialize()
    task.setValue('device', device.getUniqueValue())
    task.setValue('site', device.getValue('site'))
    task.setValue('reason', reason)
    task.setValue('priority', maintenancePriority(level))
    const title = reason === 'flapping' ? 'Device Flapping: ' : 'Device Offline: '
    task.setValue('short_description', title + device.getValue('name') + ' (' + device.getValue('device_id') + ')')
    task.setValue('description', description ||
        ('SN Sentinel did not receive a heartbeat from this device for more than ' + MISSED_BEATS_ALLOWED + ' intervals.\n' +
        'Location: ' + device.getValue('location') + '\n' +
        'Last heartbeat: ' + device.getDisplayValue('last_heartbeat') + '\n' +
        'An offline security device is a blind spot. Restore it or post a guard.'))
    if (reason === 'offline') task.setValue('offline_since', device.getValue('last_heartbeat'))
    if (hasSite && site.getValue('support_group')) task.setValue('assignment_group', site.getValue('support_group'))
    task.insert()
    return task.getValue('number') as string
}

function closeOpenTasks(device: GlideRecord, beatTime: GlideDateTime) {
    const task = new GlideRecord(T_MAINT)
    task.addActiveQuery()
    task.addQuery('device', device.getUniqueValue())
    task.addQuery('reason', 'IN', 'offline,degraded') // a heartbeat does not fix a flapping sensor
    task.query()
    while (task.next()) {
        task.setValue('work_notes', 'Device sent a heartbeat at ' + beatTime.getDisplayValue() + ' and is back online. Task closed automatically by SN Sentinel.')
        task.setValue('state', TASK_CLOSED_COMPLETE)
        task.update()
    }
}

/** Accepts "yyyy-MM-dd HH:mm:ss" (UTC) or ISO-8601. Defaults to now. */
function parseTime(value: unknown): GlideDateTime {
    const gdt = new GlideDateTime()
    if (!value) return gdt
    const s = String(value).replace('T', ' ').replace(/Z$/, '').replace(/\.\d+$/, '')
    if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(s)) gdt.setValue(s)
    return gdt
}
