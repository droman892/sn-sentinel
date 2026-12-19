import React, { useEffect, useState } from 'react'
import { ThemePref, loadPref, savePref, nextTheme, resolveTheme } from '../services/theme'

const LABEL: { [k in ThemePref]: string } = { dark: 'Dark', light: 'Light', system: 'System' }
const ICON: { [k in ThemePref]: string } = { dark: '☾', light: '☀', system: '◐' }

export default function ThemeToggle() {
    const [pref, setPref] = useState<ThemePref>(loadPref)
    useEffect(() => {
        const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null
        const apply = () => { document.documentElement.dataset.theme = resolveTheme(pref, mq ? mq.matches : true) }
        apply()
        savePref(pref)
        if (!mq) return
        mq.addEventListener('change', apply)
        return () => mq.removeEventListener('change', apply)
    }, [pref])
    const next = nextTheme(pref)
    return (
        <button className="ghost theme-toggle" onClick={() => setPref(next)}
            aria-label={`Theme: ${LABEL[pref]}. Switch to ${LABEL[next]}.`} title={`Theme: ${LABEL[pref]} (click for ${LABEL[next]})`}>
            <span aria-hidden="true">{ICON[pref]}</span> {LABEL[pref]}
        </button>
    )
}
