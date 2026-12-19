import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

/**
 * WCAG 2.1 contrast check of the theme tokens in app.css, for both themes.
 * Normal text needs 4.5:1 (AA). UI parts such as borders and focus rings need 3:1.
 */
const css = readFileSync(new URL('../../src/client/app.css', import.meta.url), 'utf8')

function tokens(selector: string): { [k: string]: string } {
    const i = css.indexOf(selector)
    assert.ok(i >= 0, `theme block ${selector} not found`)
    const block = css.substring(css.indexOf('{', i) + 1, css.indexOf('}', i))
    const out: { [k: string]: string } = {}
    for (const m of block.matchAll(/--([a-z0-9-]+):\s*(#[0-9a-fA-F]{6})/g)) out[m[1]] = m[2]
    return out
}

function lum(hex: string): number {
    const c = [1, 3, 5].map((i) => parseInt(hex.substring(i, i + 2), 16) / 255)
        .map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)))
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}
export function ratio(a: string, b: string): number {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p)
    return (x + 0.05) / (y + 0.05)
}

const THEMES = { dark: tokens(':root, [data-theme="dark"]'), light: tokens('[data-theme="light"]') }
const TEXT_ON = ['bg', 'panel', 'panel-2']
const TEXT_TOKENS = ['text', 'muted', 'accent', 'good', 'warn', 'bad', 'mid', 'combo']

describe('color contrast (WCAG 2.1 AA)', () => {
    test('ratio() matches the WCAG reference values', () => {
        assert.equal(Math.round(ratio('#000000', '#ffffff') * 10) / 10, 21)
        assert.equal(Math.round(ratio('#777777', '#ffffff') * 100) / 100, 4.48)
    })

    for (const [name, t] of Object.entries(THEMES)) {
        test(`${name}: every text color has 4.5:1 on every surface`, () => {
            const fails: string[] = []
            for (const fg of TEXT_TOKENS) for (const bg of TEXT_ON) {
                const r = ratio(t[fg], t[bg])
                if (r < 4.5) fails.push(`--${fg} on --${bg} = ${r.toFixed(2)}`)
            }
            assert.deepEqual(fails, [])
        })

        test(`${name}: button text has 4.5:1 on the button color`, () => {
            assert.ok(ratio(t['on-accent'], t['button-bg']) >= 4.5, `${ratio(t['on-accent'], t['button-bg']).toFixed(2)}`)
        })

        test(`${name}: the focus ring (accent) has 3:1 on the page and panels`, () => {
            for (const bg of TEXT_ON) assert.ok(ratio(t.accent, t[bg]) >= 3)
        })
    }
})
