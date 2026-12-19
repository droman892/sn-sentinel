import React, { useEffect, useState } from 'react'
import { ThemePref, loadPref, savePref, nextTheme } from '../services/theme'

const LABEL: { [k in ThemePref]: string } = { dark: 'Dark Mode', light: 'Light Mode' }

export default function ThemeToggle() {
    const [pref, setPref] = useState<ThemePref>(loadPref)
    useEffect(() => {
        document.documentElement.dataset.theme = pref
        savePref(pref)
    }, [pref])
    const next = nextTheme(pref)
    return (
        <button className="ghost theme-toggle" onClick={() => setPref(next)} aria-pressed={pref === 'light'}
            aria-label={`Theme: ${LABEL[pref]}. Switch to ${LABEL[next]}.`} title={`Switch to ${LABEL[next]} mode`}>
            {LABEL[pref]}
        </button>
    )
}
