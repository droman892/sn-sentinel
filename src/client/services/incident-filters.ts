/**
 * Filters for the Open Security Incidents panel (pure, unit tested).
 * Self-contained so Node can test it without a bundler.
 */
export interface IncidentLike { number: string; short_description: string; priority: string; site: string; created: string }
export interface IncidentFilter { q: string; priority: string; site: string; age: string }
export const NO_FILTER: IncidentFilter = { q: '', priority: 'all', site: 'all', age: 'all' }

export const AGE_OPTIONS: [string, string][] = [['all', 'Any Age'], ['1h', 'Under 1 Hour'], ['24h', '1 to 24 Hours'], ['old', 'Over 24 Hours']]

function ageMinutes(created: string, now: number): number {
    const t = new Date(String(created || '').replace(' ', 'T') + 'Z').getTime()
    return isNaN(t) ? -1 : (now - t) / 60000
}

export function matchesAge(created: string, age: string, now: number): boolean {
    if (age === 'all') return true
    const m = ageMinutes(created, now)
    if (m < 0) return false
    if (age === '1h') return m < 60
    if (age === '24h') return m >= 60 && m < 1440
    return m >= 1440
}

export function filterIncidents<T extends IncidentLike>(rows: T[], f: IncidentFilter, now: number = Date.now()): T[] {
    const q = f.q.trim().toLowerCase()
    return rows.filter((r) =>
        (!q || r.number.toLowerCase().indexOf(q) >= 0 || (r.short_description || '').toLowerCase().indexOf(q) >= 0) &&
        (f.priority === 'all' || r.priority === f.priority) &&
        (f.site === 'all' || r.site === f.site) &&
        matchesAge(r.created, f.age, now))
}

export function isFiltered(f: IncidentFilter): boolean {
    return !!f.q.trim() || f.priority !== 'all' || f.site !== 'all' || f.age !== 'all'
}
