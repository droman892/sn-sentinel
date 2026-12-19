/** Theme: the SOC look is dark by default; operators can switch to light. */
export type ThemePref = 'dark' | 'light'
export const THEME_KEY = 'sn-sentinel.theme'

export function nextTheme(p: ThemePref): ThemePref {
    return p === 'dark' ? 'light' : 'dark'
}

/** Anything other than an explicit "light" is dark (the default). */
export function parsePref(v: unknown): ThemePref {
    return v === 'light' ? 'light' : 'dark'
}

/** Browser storage can be missing or throw (private mode, embedded frames): never let that break the page. */
export function loadPref(): ThemePref {
    try { return parsePref(window.localStorage.getItem(THEME_KEY)) } catch { return 'dark' }
}
export function savePref(p: ThemePref) {
    try { window.localStorage.setItem(THEME_KEY, p) } catch { /* not stored; the choice lasts for this page */ }
}
