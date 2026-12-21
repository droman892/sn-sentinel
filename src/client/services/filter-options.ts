/**
 * Fixed option lists for the dashboard filters (pure, unit tested).
 * The lists show every possible value, not only the values in the current rows,
 * so an operator sees the same choices whatever the data (like Outcome and Age).
 * Keep in step with the choice lists in src/fluent/tables (rule.incident_priority, alarm.alarm_type).
 */
export const PRIORITY_OPTIONS: [string, string][] = [['1', 'P1 - Critical'], ['2', 'P2 - High'], ['3', 'P3 - Moderate'], ['4', 'P4 - Low']]

export const ALARM_TYPE_OPTIONS: [string, string][] = [
    ['door_forced', 'Door Forced Open'],
    ['door_held', 'Door Held Open'],
    ['invalid_badge', 'Invalid Badge'],
    ['tamper', 'Device Tamper'],
    ['motion', 'Motion Detected'],
    ['device_offline', 'Device Offline'],
]

export interface SiteLike { sys_id: string; name: string }

/** Every site, sorted by name. Returns [value, label]; key chooses the value (sys_id or name). */
export function siteOptions(sites: SiteLike[], key: 'sys_id' | 'name'): [string, string][] {
    return sites
        .filter((s) => s && s.name)
        .map((s) => [s[key], s.name] as [string, string])
        .sort((a, b) => a[1].localeCompare(b[1]))
}
