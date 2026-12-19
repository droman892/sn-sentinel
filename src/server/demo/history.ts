/**
 * Sample history generator (pure: no Glide APIs, so unit tests run it in Node).
 *
 * Produces ~23 hours of realistic alarms for a set of devices:
 *   - background noise that stays below every rule threshold (single door-held, bad swipes, motion)
 *   - bursts that cross a threshold and become incidents (forced doors, badge attacks,
 *     repeated door-held, tamper, after-hours motion at a site)
 * Output is sorted oldest first, so the correlation engine sees events in real time order.
 */

export interface HistoryDevice { device_id: string; device_type: string; site_code: string }
export interface HistoryAlarm {
    external_event_id: string; device_id: string; alarm_type: string; severity: number; event_time: string
    source: string; badge_id?: string
    [key: string]: unknown
}
export interface HistoryPlan { alarms: HistoryAlarm[]; expected_incidents: number }

const HOUR = 3600
const SPAN = 23 * HOUR

/** Deterministic pseudo-random numbers, so the same seed gives the same history. */
export function seededRandom(seed: number): () => number {
    let s = seed % 2147483647
    if (s <= 0) s += 2147483646
    return () => (s = (s * 16807) % 2147483647) / 2147483647
}

/** UTC "yyyy-MM-dd HH:mm:ss" for a time that is secondsAgo before nowMs. */
export function utcString(nowMs: number, secondsAgo: number): string {
    return new Date(nowMs - Math.round(secondsAgo) * 1000).toISOString().replace('T', ' ').slice(0, 19)
}

export function generateHistory(devices: HistoryDevice[], nowMs: number, seed = 42): HistoryPlan {
    const rnd = seededRandom(seed)
    const pick = <T>(a: T[]): T => a[Math.floor(rnd() * a.length)]
    const byType = (t: string) => devices.filter((d) => d.device_type === t)
    const readers = byType('card_reader')
    const doors = byType('door_contact')
    const motionSources = byType('camera').concat(byType('intrusion_sensor'))
    const tamperSources = byType('intrusion_sensor').concat(byType('camera'), byType('panel'))
    const sites = Array.from(new Set(devices.map((d) => d.site_code)))

    const raw: { d: HistoryDevice; type: string; ago: number; sev: number; badge?: string }[] = []
    const add = (d: HistoryDevice | undefined, type: string, ago: number, sev: number, badge?: string) => {
        if (d) raw.push({ d, type, ago, sev, badge })
    }
    const anyTime = (min = 300) => min + rnd() * (SPAN - min)
    let expected = 0

    // Background noise: spread out, so no single device or site reaches a threshold by accident.
    if (doors.length) for (let i = 0; i < 70; i++) add(pick(doors), 'door_held', anyTime(), 4)
    if (readers.length) for (let i = 0; i < 70; i++) add(pick(readers), 'invalid_badge', anyTime(), 4, 'B-' + (10000 + Math.floor(rnd() * 80000)))
    if (motionSources.length) for (let i = 0; i < 50; i++) add(pick(motionSources), 'motion', anyTime(), 4)

    // Incidents
    if (doors.length) for (let i = 0; i < 4; i++) { add(pick(doors), 'door_forced', anyTime(600), 1); expected++ }
    if (readers.length) for (let i = 0; i < 4; i++) {
        const d = pick(readers), t = anyTime(1200), k = 5 + Math.floor(rnd() * 3), badge = 'B-9' + Math.floor(rnd() * 9000)
        for (let j = 0; j < k; j++) add(d, 'invalid_badge', t - j * 30, 2, badge)
        expected++
    }
    if (doors.length) for (let i = 0; i < 8; i++) {
        const d = pick(doors), t = anyTime(1200), k = 3 + Math.floor(rnd() * 2)
        for (let j = 0; j < k; j++) add(d, 'door_held', t - j * 200, 3)
        expected++
    }
    if (tamperSources.length) for (let i = 0; i < 3; i++) { add(pick(tamperSources), 'tamper', anyTime(600), 2); expected++ }

    // Coordinated attacks: a badge attack on a reader, then a forced door at the same site 3 minutes later.
    const sitesWithBoth = sites.filter((s) => readers.some((r) => r.site_code === s) && doors.some((d) => d.site_code === s))
    for (let i = 0; i < 2 && sitesWithBoth.length; i++) {
        const site = pick(sitesWithBoth)
        const reader = pick(readers.filter((r) => r.site_code === site))
        const door = pick(doors.filter((d) => d.site_code === site))
        const t = anyTime(1800), badge = 'B-7' + Math.floor(rnd() * 9000)
        for (let j = 0; j < 6; j++) add(reader, 'invalid_badge', t - j * 25, 2, badge)
        add(door, 'door_forced', Math.max(60, t - 5 * 25 - 180), 1) // 3 min after the last swipe
        expected += 3 // badge incident + forced-door incident + coordinated parent
    }

    // One flapping sensor: 24 alarms in 8 minutes (a broken door contact).
    if (doors.length) {
        const d = pick(doors), t = anyTime(2400)
        for (let j = 0; j < 24; j++) add(d, 'door_held', t - j * 20, 4)
    }
    for (let i = 0; i < 4 && sites.length; i++) {
        const site = pick(sites)
        const pool = motionSources.filter((d) => d.site_code === site)
        if (!pool.length) continue
        const t = anyTime(1200), k = 4 + Math.floor(rnd() * 2)
        for (let j = 0; j < k; j++) add(pick(pool), 'motion', t - j * 90, 3)
        expected++
    }

    raw.sort((a, b) => b.ago - a.ago) // oldest first
    const alarms = raw.map((r, i) => {
        const a: HistoryAlarm = {
            external_event_id: 'HIST-' + seed + '-' + nowMs + '-' + i,
            device_id: r.d.device_id,
            alarm_type: r.type,
            severity: r.sev,
            event_time: utcString(nowMs, r.ago),
            source: 'sn-sentinel-history',
        }
        if (r.badge) a.badge_id = r.badge
        return a
    })
    // "expected" is an upper bound: random background noise can occasionally join a burst.
    return { alarms, expected_incidents: expected }
}

export const CLOSE_NOTES: { [type: string]: string } = {
    door_held: 'Verified on camera: delivery crew propped the door. Facilities informed. Closing.',
    door_forced: 'Guard dispatched. A contractor with a lost badge forced the door. Badge reissued, report filed.',
    invalid_badge: 'Badge holder contacted: badge expired after a role change. Access renewed by the security admin.',
    motion: 'Camera review: cleaning crew after hours. Guard log updated.',
    tamper: 'Technician found a loose enclosure cover. Cover secured.',
}

/** Devices that go silent in the sample history (one camera/sensor per site, max 3). */
export function pickOutageDevices(devices: HistoryDevice[], max = 3): string[] {
    const out: string[] = []
    const seen = new Set<string>()
    for (const d of devices) {
        if (out.length >= max) break
        if ((d.device_type === 'camera' || d.device_type === 'intrusion_sensor') && !seen.has(d.site_code)) {
            seen.add(d.site_code)
            out.push(d.device_id)
        }
    }
    return out
}
