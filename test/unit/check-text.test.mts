import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
// @ts-expect-error plain ES module without types
import { scanText, fixText, demojibake } from '../../scripts/check-text.mjs'

// Inputs use \u escapes, so this file itself passes the text check.
const rules = (t: string) => scanText(t, 'x.md').map((f: { rule: string }) => f.rule)

describe('text check', () => {
    const cases: [string, string, string][] = [
        ['em dash', 'a \u00e2\u20ac\u201d b', 'a \u2014 b'],
        ['arrow', 'A \u00e2\u2020\u2019 B', 'A \u2192 B'],
        ['middle dot', 'x \u00c2\u00b7 y', 'x \u00b7 y'],
        ['check mark emoji', '\u00e2\u0153\u2026 done', '\u2705 done'],
        ['4-byte emoji', '\u00f0\u0178\u0161\u20ac go', '\ud83d\ude80 go'],
        ['greater or equal', '\u00e2\u2030\u00a5 90%', '\u2265 90%'],
        ['lost quote byte', 'say \u00e2\u20ac hi', 'say " hi'],
    ]
    for (const [name, bad, good] of cases) {
        test(`finds and repairs mojibake: ${name}`, () => {
            assert.ok(rules(bad).includes('mojibake'))
            assert.equal(fixText(bad), good)
            assert.deepEqual(rules(good), [])
        })
    }

    test('repairs text that was mis-decoded twice', () => {
        const twice = 'a \u00c3\u00a2\u00e2\u201a\u00ac\u00e2\u20ac\u009d b'
        assert.equal(fixText(twice), 'a \u2014 b')
    })

    test('removes BOM, zero-width, bidi and control characters; replaces NBSP', () => {
        const bad = '\ufeffa\u200bb\u202ec\u0007d\u00a0e'
        assert.deepEqual(new Set(rules(bad)), new Set(['bom', 'zero-width', 'bidi-control', 'control-char', 'non-breaking-space']))
        assert.equal(fixText(bad), 'abcd e')
    })

    test('reports U+FFFD but does not guess a repair', () => {
        assert.deepEqual(rules('lost \ufffd here'), ['replacement-char'])
        assert.equal(fixText('lost \ufffd here'), 'lost \ufffd here')
    })

    test('keeps correct text: accents, Spanish, real dashes, quotes, emoji, ZWJ sequences', () => {
        const ok = 'Caf\u00e9, se\u00f1or, r\u00e9sum\u00e9 \u2014 \u201cquoted\u201d \u2192 \u2705 \ud83d\ude80 \ud83d\udc68\u200d\ud83d\udcbb'
        assert.deepEqual(rules(ok), [])
        assert.equal(fixText(ok), ok)
    })

    test('keeps CRLF line endings and allow-listed lines', () => {
        assert.equal(fixText('a\u00c2\u00b7b\r\nc'), 'a\u00b7b\r\nc')
        const allowed = 'x \u00c2\u00b7 y // text-check: allow'
        assert.deepEqual(rules(allowed), [])
        assert.equal(fixText(allowed), allowed)
    })

    test('demojibake returns null for text that is not mojibake', () => {
        assert.equal(demojibake('\u00e9\u00b7'), null)
    })
})
