/** Theme preference: the SOC look is dark by default; operators can choose light or follow the OS. */
export type ThemePref = 'dark' | 'light' | 'system'
export const THEME_KEY = 'sn-sentinel.theme'
export const THEME_ORDER: ThemePref[] = ['dark', 'light', 'system']

export function nextTheme(p: ThemePref): ThemePref {
    return THEME_ORDER[(THEME_ORDER.indexOf(p) + 1) % THEME_ORDER.length]
}

/** The theme to paint: 'system' follows prefers-color-scheme. */
export function resolveTheme(p: ThemePref, systemDark: boolean): 'dark' | 'light' {
    return p === 'system' ? (systemDark ? 'dark' : 'light') : p
}

export function parsePref(v: unknown): ThemePref {
    return v === 'light' || v === 'system' || v === 'dark' ? v : 'dark'
}

/** Browser storage can be missing or throw (private mode, embedded frames): never let that break the page. */
export function loadPref(): ThemePref {
    try { return parsePref(window.localStorage.getItem(THEME_KEY)) } catch { return 'dark' }
}
export function savePref(p: ThemePref) {
    try { window.localStorage.setItem(THEME_KEY, p) } catch { /* not stored; the choice lasts for this page */ }
}
