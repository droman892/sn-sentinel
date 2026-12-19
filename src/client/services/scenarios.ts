// Demo scenarios. Same story as scripts/simulator.mjs, sent through the signed-in session.

const DEV = {
    hqLobbyReader: 'ACS-HQ-0001', hqLobbyDoor: 'ACS-HQ-0002', hqDock: 'ACS-HQ-0003', hqExec: 'ACS-HQ-0004',
    hqGarageCam: 'VMS-HQ-0101', dcMantrap: 'ACS-DC-0001', dcHallDoor: 'ACS-DC-0002', dcFence: 'IDS-DC-0201',
    dcHallCam: 'VMS-DC-0101', cltDock: 'ACS-CLT-0001', cltPanel: 'ACS-CLT-0002', cltYardCam: 'VMS-CLT-0101',
}
export const ALL_DEVICES = Object.values(DEV)
export const SILENT_DEVICES = [DEV.dcFence, DEV.cltYardCam]

const uuid = () => (crypto as any).randomUUID ? (crypto as any).randomUUID() : String(Date.now()) + Math.random()
export const utc = (secondsAgo = 0) => new Date(Date.now() - secondsAgo * 1000).toISOString().replace('T', ' ').slice(0, 19)
export const a = (device_id: string, alarm_type: string, secondsAgo: number, severity = 3, extra: object = {}) =>
    ({ external_event_id: 'DASH-' + uuid(), device_id, alarm_type, severity, event_time: utc(secondsAgo), source: 'sn-sentinel-dashboard', ...extra })

export const scenarios = {
    noise: () => [
        a(DEV.hqLobbyDoor, 'door_held', 600, 4), a(DEV.hqDock, 'door_held', 540, 4), a(DEV.cltDock, 'door_held', 900, 4),
        a(DEV.hqLobbyReader, 'invalid_badge', 500, 4), a(DEV.hqLobbyReader, 'invalid_badge', 420, 4),
        a(DEV.hqExec, 'invalid_badge', 380, 4), a(DEV.cltPanel, 'invalid_badge', 360, 4),
        a(DEV.hqGarageCam, 'motion', 300, 4), a(DEV.cltYardCam, 'motion', 280, 4),
        a(DEV.hqDock, 'door_held', 240, 4), a(DEV.dcMantrap, 'invalid_badge', 1500, 4), a(DEV.hqLobbyDoor, 'door_held', 120, 4),
    ],
    dock: () => [a(DEV.cltDock, 'door_held', 540), a(DEV.cltDock, 'door_held', 300), a(DEV.cltDock, 'door_held', 30)],
    attack: () => [
        a(DEV.dcMantrap, 'invalid_badge', 150, 2, { badge_id: 'B-99001' }), a(DEV.dcMantrap, 'invalid_badge', 120, 2, { badge_id: 'B-99001' }),
        a(DEV.dcMantrap, 'invalid_badge', 95, 2, { badge_id: 'B-99002' }), a(DEV.dcMantrap, 'invalid_badge', 70, 2, { badge_id: 'B-99002' }),
        a(DEV.dcMantrap, 'invalid_badge', 45, 2, { badge_id: 'B-99003' }), a(DEV.dcHallDoor, 'door_forced', 20, 1),
        a(DEV.dcMantrap, 'invalid_badge', 10, 2, { badge_id: 'B-99003' }),
    ],
}
