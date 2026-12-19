import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import { nextTheme, resolveTheme, parsePref, loadPref, savePref, THEME_KEY } from '../../src/client/services/theme.ts'

describe('theme preference', () => {
    test('cycles dark -> light -> system -> dark', () => {
        assert.equal(nextTheme('dark'), 'light')
        assert.equal(nextTheme('light'), 'system')
        assert.equal(nextTheme('system'), 'dark')
    })

    test('system follows the OS setting', () => {
        assert.equal(resolveTheme('system', true), 'dark')
        assert.equal(resolveTheme('system', false), 'light')
        assert.equal(resolveTheme('light', true), 'light')
    })

    test('unknown stored values fall back to dark', () => {
        assert.equal(parsePref('neon'), 'dark')
        assert.equal(parsePref(null), 'dark')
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
        savePref('system')
        assert.equal(store[THEME_KEY], 'system')
        assert.equal(loadPref(), 'system')
    })
})
