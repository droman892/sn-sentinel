
/**
 * Live feed for demo calls: one small batch every 10 seconds, like a real SOC on a busy day.
 * Every tick sends background noise (mostly suppressed). On a fixed rhythm it adds a real event,
 * so new incidents keep appearing while you talk:
 *   tick 2, 8, 14, ...  door held open 3 times at one door      -> P3 incident (with playbook)
 *   tick 4, 10, 16, ... forced door                             -> P1 incident (with playbook)
 *   tick 6, 18, 30, ... badge attack, then a forced door        -> coordinated intrusion (P1 parent)
 * Device health changes now and then, never all at once (see planHealth).
 * Pure (no network), so it is unit tested; the random source is injectable.
 */
export const LIVE_INTERVAL_MS = 10000

// Self-contained (no imports) so Node can unit test it without a bundler.
const uuid = () => (globalThis.crypto && globalThis.crypto.randomUUID ? globalThis.crypto.randomUUID() : String(Date.now()) + Math.random())
const utc = (secondsAgo: number) => new Date(Date.now() - secondsAgo * 1000).toISOString().replace('T', ' ').slice(0, 19)
const a = (device_id: string, alarm_type: string, secondsAgo: number, severity: number, extra: object = {}) =>
    ({ external_event_id: 'LIVE-' + uuid(), device_id, alarm_type, severity, event_time: utc(secondsAgo), source: 'sn-sentinel-live-feed', ...extra })

export interface LiveDevice { device_id: string; device_type: string; site: string; status: string }
export interface LiveBatch { alarms: object[]; story: string }

const DOORS = ['card_reader', 'door_contact', 'panel']
const READERS = ['card_reader']
const SENSORS = ['camera', 'intrusion_sensor']

function pick<T>(list: T[], rand: () => number): T | undefined {
    return list.length ? list[Math.floor(rand() * list.length) % list.length] : undefined
}

export function liveBatch(tick: number, devices: LiveDevice[], rand: () => number = Math.random): LiveBatch {
    const up = devices.filter((d) => d.status !== 'offline')
    const of = (types: string[], site?: string) => up.filter((d) => types.indexOf(d.device_type) >= 0 && (!site || d.site === site))
    const alarms: object[] = []
    const stories: string[] = []

    // Background noise: 2-4 low-severity alarms anywhere (most are suppressed below threshold).
    const noise = 2 + Math.floor(rand() * 3)
    for (let i = 0; i < noise; i++) {
        const kind = Math.floor(rand() * 3)
        const d = kind === 0 ? pick(of(DOORS), rand) : kind === 1 ? pick(of(READERS), rand) : pick(of(SENSORS), rand)
        if (d) alarms.push(a(d.device_id, kind === 0 ? 'door_held' : kind === 1 ? 'invalid_badge' : 'motion', Math.floor(rand() * 9), 4))
    }

    if (tick > 0 && tick % 12 === 6) {
        // Badge attack at one site, then a forced door at the same site -> coordinated intrusion.
        const reader = pick(of(READERS), rand)
        const door = reader && pick(of(DOORS, reader.site).filter((d) => d.device_id !== reader.device_id), rand)
        if (reader && door) {
            for (let i = 0; i < 5; i++) alarms.push(a(reader.device_id, 'invalid_badge', 9 - i, 2, { badge_id: 'B-LIVE-' + (tick * 10 + i) }))
            alarms.push(a(door.device_id, 'door_forced', 0, 1))
            stories.push('Badge attack + forced door at ' + reader.site)
        }
    } else if (tick > 0 && tick % 6 === 4) {
        const door = pick(of(DOORS), rand)
        if (door) { alarms.push(a(door.device_id, 'door_forced', 0, 1)); stories.push('Forced door at ' + door.site) }
    } else if (tick > 0 && tick % 6 === 2) {
        const door = pick(of(['door_contact', 'panel']), rand) || pick(of(DOORS), rand)
        if (door) {
            for (let i = 0; i < 3; i++) alarms.push(a(door.device_id, 'door_held', 8 - i * 3, 3))
            stories.push('Door held open 3x at ' + door.site)
        }
    }
    return { alarms, story: stories.length ? stories.join('; ') : 'background noise' }
}

export interface HealthPlan { silence: string[]; recover: string[]; heartbeat: string[]; story: string }
export const MAX_LIVE_OFFLINE = 3

/**
 * Sporadic device health for the live feed:
 *   - every 3rd batch, online devices send a heartbeat (keeps the fleet fresh even if the server job runs late)
 *   - every 5th batch (from batch 3), ONE random online device goes silent -> offline + maintenance task
 *     (at most MAX_LIVE_OFFLINE offline at a time)
 *   - each batch, every offline device has a 35% chance to come back (heartbeat -> recovered, task closed)
 */
export function planHealth(tick: number, devices: LiveDevice[], rand: () => number = Math.random): HealthPlan {
    const offline = devices.filter((d) => d.status === 'offline')
    const online = devices.filter((d) => d.status === 'online' || d.status === 'degraded')
    const recover = offline.filter(() => rand() < 0.35).map((d) => d.device_id)
    const silence: string[] = []
    if (tick % 5 === 3 && offline.length - recover.length < MAX_LIVE_OFFLINE) {
        const d = pick(online, rand)
        if (d) silence.push(d.device_id)
    }
    const heartbeat = tick % 3 === 0 ? online.map((d) => d.device_id).filter((id) => silence.indexOf(id) < 0) : []
    const parts: string[] = []
    if (silence.length) parts.push(silence[0] + ' went silent')
    if (recover.length) parts.push(recover.join(', ') + ' back online')
    return { silence, recover, heartbeat, story: parts.join('; ') }
}
