import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import { nextTheme, parsePref, loadPref, savePref, THEME_KEY } from '../../src/client/services/theme.ts'

describe('theme preference (dark default, light option)', () => {
    test('toggles dark <-> light', () => {
        assert.equal(nextTheme('dark'), 'light')
        assert.equal(nextTheme('light'), 'dark')
    })

    test('dark is the default; old or unknown values fall back to dark', () => {
        assert.equal(parsePref(null), 'dark')
        assert.equal(parsePref('system'), 'dark')
        assert.equal(parsePref('neon'), 'dark')
        assert.equal(parsePref('light'), 'light')
    })

    test('storage that throws never breaks the page', () => {
        const g = globalThis as unknown as { window: unknown }
        g.window = { localStorage: { getItem: () => { throw new Error('blocked') }, setItem: () => { throw new Error('blocked') } } }
        assert.equal(loadPref(), 'dark')
        assert.doesNotThrow(() => savePref('light'))
    })

    test('a stored choice is read back', () => {
        const store: { [k: string]: string } = {}
        const g = globalThis as unknown as { window: unknown }
        g.window = { localStorage: { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => { store[k] = v } } }
        savePref('light')
        assert.equal(store[THEME_KEY], 'light')
        assert.equal(loadPref(), 'light')
    })
})
