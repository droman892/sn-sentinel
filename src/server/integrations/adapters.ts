/**
 * Vendor adapters (pure: no Glide APIs). Each adapter converts a native event from a security system into
 * the SN Sentinel alarm schema. The formats below are generic shapes of the three common source types; a
 * real deployment maps the specific vendor's fields the same way.
 *
 *   access-control  door / reader events  (access denied, forced, held, tamper)
 *   vms             video analytics events (motion, intrusion, camera tamper, video loss)
 *   contact-id      intrusion panel events in SIA/Ademco Contact ID style (qualifier + 3-digit event code)
 */

export interface AdaptedAlarm {
    external_event_id: string; device_id: string; alarm_type: string; severity: number; event_time?: string
    source: string; badge_id?: string; [key: string]: unknown
}
export type AdaptResult = { ok: true; alarm: AdaptedAlarm } | { ok: false; message: string }
type Native = { [k: string]: unknown }

export const FORMATS = ['access-control', 'vms', 'contact-id']

const ACCESS_EVENTS: { [k: string]: [string, number] } = {
    ACCESS_DENIED: ['invalid_badge', 3], INVALID_CREDENTIAL: ['invalid_badge', 3], ANTI_PASSBACK: ['invalid_badge', 3],
    DOOR_FORCED_OPEN: ['door_forced', 1], DOOR_HELD_OPEN: ['door_held', 3], READER_TAMPER: ['tamper', 2], PANEL_TAMPER: ['tamper', 2],
}
const VMS_ANALYTICS: { [k: string]: [string, number] } = {
    MOTION: ['motion', 4], INTRUSION: ['motion', 2], LOITERING: ['motion', 3], LINE_CROSSING: ['motion', 3],
    CAMERA_TAMPER: ['tamper', 2], SCENE_CHANGE: ['tamper', 2], VIDEO_LOSS: ['device_offline', 2],
}
// Contact ID event codes (3 digits). 13x = burglary, 137/144/145/383 = tamper, 35x = communication trouble.
const CONTACT_ID: { [k: string]: [string, number] } = {
    '130': ['motion', 2], '131': ['motion', 2], '132': ['motion', 2], '133': ['motion', 1], '134': ['door_forced', 1],
    '137': ['tamper', 2], '144': ['tamper', 2], '145': ['tamper', 2], '383': ['tamper', 2],
    '350': ['device_offline', 2], '354': ['device_offline', 2],
}
export const VMS_MIN_CONFIDENCE = 0.6

const str = (v: unknown) => (v === undefined || v === null ? '' : String(v).trim())

export function adapt(format: string, native: unknown): AdaptResult {
    if (!native || typeof native !== 'object' || Array.isArray(native)) return { ok: false, message: 'Event must be a JSON object.' }
    const n = native as Native
    if (format === 'access-control') return accessControl(n)
    if (format === 'vms') return vms(n)
    if (format === 'contact-id') return contactId(n)
    return { ok: false, message: `Unknown format "${format}". Use one of: ${FORMATS.join(', ')}` }
}

function accessControl(n: Native): AdaptResult {
    const type = str(n.event_type).toUpperCase()
    const map = ACCESS_EVENTS[type]
    if (!map) return { ok: false, message: `Unsupported access-control event_type "${type}".` }
    const device = str(n.device_id || n.door_id || n.reader_id)
    if (!device) return { ok: false, message: 'device_id, door_id or reader_id is required.' }
    const alarm: AdaptedAlarm = {
        external_event_id: 'AC-' + str(n.event_id || n.id), device_id: device, alarm_type: map[0], severity: map[1],
        event_time: str(n.occurred_at || n.timestamp) || undefined, source: 'adapter:access-control',
    }
    if (n.credential_id) alarm.badge_id = str(n.credential_id)
    if (alarm.external_event_id === 'AC-') return { ok: false, message: 'event_id is required.' }
    return { ok: true, alarm }
}

function vms(n: Native): AdaptResult {
    const analytic = str(n.analytic).toUpperCase()
    const map = VMS_ANALYTICS[analytic]
    if (!map) return { ok: false, message: `Unsupported VMS analytic "${analytic}".` }
    if (n.confidence !== undefined && Number(n.confidence) < VMS_MIN_CONFIDENCE) {
        return { ok: false, message: `Confidence ${n.confidence} is below ${VMS_MIN_CONFIDENCE}; event dropped as noise.` }
    }
    const device = str(n.camera_id || n.device_id)
    if (!device) return { ok: false, message: 'camera_id is required.' }
    const id = str(n.event_id || n.id)
    if (!id) return { ok: false, message: 'event_id is required.' }
    return { ok: true, alarm: { external_event_id: 'VMS-' + id, device_id: device, alarm_type: map[0], severity: map[1], event_time: str(n.timestamp) || undefined, source: 'adapter:vms' } }
}

/**
 * Contact ID: "event" is qualifier (1 digit) + code (3 digits), for example "1137" = new tamper event.
 * Qualifier 1 = new event, 3 = restore (ignored), 6 = status (ignored).
 * Device mapping convention: device_id = account + "-" + zone (for example IDS-DC + 0201 = IDS-DC-0201).
 */
function contactId(n: Native): AdaptResult {
    const event = str(n.event).replace(/\D/g, '')
    if (event.length !== 4) return { ok: false, message: 'event must be 4 digits: qualifier + 3-digit code (for example 1137).' }
    const qualifier = event[0]
    const code = event.slice(1)
    if (qualifier !== '1') return { ok: false, message: `Qualifier ${qualifier} (restore/status) is not an alarm; ignored.` }
    const map = CONTACT_ID[code]
    if (!map) return { ok: false, message: `Unsupported Contact ID code ${code}.` }
    const account = str(n.account), zone = str(n.zone)
    if (!account || !zone) return { ok: false, message: 'account and zone are required.' }
    const ts = str(n.timestamp)
    return {
        ok: true,
        alarm: {
            external_event_id: `CID-${account}-${zone}-${event}-${ts || str(n.sequence)}`,
            device_id: `${account}-${zone}`, alarm_type: map[0], severity: map[1], event_time: ts || undefined, source: 'adapter:contact-id',
        },
    }
}
