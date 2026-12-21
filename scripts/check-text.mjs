#!/usr/bin/env node
/**
 * Text hygiene check for SN Sentinel (no dependencies).
 *
 * Finds characters that must not go public:
 *   - mojibake: UTF-8 text that was read as Windows-1252 and saved again
 *     (for example an em dash that shows as three odd characters)
 *   - the replacement character U+FFFD (the original character is lost)
 *   - a byte order mark (BOM), zero-width characters, bidi controls ("Trojan Source")
 *   - control characters, non-breaking spaces, files that are not valid UTF-8
 *
 *   node scripts/check-text.mjs                 check every file git tracks
 *   node scripts/check-text.mjs --staged        check only staged files (pre-commit hook)
 *   node scripts/check-text.mjs --fix           repair the files in place, then check again
 *
 * Exit 1 when a problem remains. A line can be allow-listed with the comment "text-check: allow".
 * This file uses only \u escapes, so it does not contain the characters it looks for.
 */
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

// Windows-1252 characters for bytes 0x80-0x9F (the other bytes map to the same code point).
const CP1252 = new Map([
    [0x20ac, 0x80], [0x201a, 0x82], [0x0192, 0x83], [0x201e, 0x84], [0x2026, 0x85], [0x2020, 0x86],
    [0x2021, 0x87], [0x02c6, 0x88], [0x2030, 0x89], [0x0160, 0x8a], [0x2039, 0x8b], [0x0152, 0x8c],
    [0x017d, 0x8e], [0x2018, 0x91], [0x2019, 0x92], [0x201c, 0x93], [0x201d, 0x94], [0x2022, 0x95],
    [0x2013, 0x96], [0x2014, 0x97], [0x02dc, 0x98], [0x2122, 0x99], [0x0161, 0x9a], [0x203a, 0x9b],
    [0x0153, 0x9c], [0x017e, 0x9e], [0x0178, 0x9f],
])
const C = '[\\u0080-\\u00bf' + [...CP1252.keys()].map((c) => '\\u' + c.toString(16).padStart(4, '0')).join('') + ']'
// Lead byte decides the length: 2-byte (C2-DF), 3-byte (E0-EF), 4-byte (F0-F4) UTF-8 sequences.
const MOJIBAKE = new RegExp(`[\\u00c2-\\u00df]${C}|[\\u00e0-\\u00ef]${C}{2}|[\\u00f0-\\u00f4]${C}{3}`, 'g')
// E2 80 9D (right double quote): byte 9D has no Windows-1252 character, so it is often lost.
const BROKEN_QUOTE = new RegExp(`\\u00e2\\u20ac(?!${C})`, 'g')
const strict = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true })

/** Returns the repaired text of one mojibake match, or null when the match is not mojibake. */
export function demojibake(s) {
    const bytes = []
    for (const ch of s) {
        const c = ch.codePointAt(0)
        const b = c < 0x100 ? c : CP1252.get(c)
        if (b === undefined) return null
        bytes.push(b)
    }
    try { return strict.decode(Uint8Array.from(bytes)) } catch { return null }
}

const RULES = [
    { id: 'replacement-char', re: /\ufffd/g, fix: null, hint: 'the original character is lost: type it again' },
    { id: 'zero-width', re: /[\u200b\u200c\u2060\ufeff]/g, fix: '' },
    { id: 'bidi-control', re: /[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, fix: '' },
    { id: 'control-char', re: /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, fix: '' },
    { id: 'non-breaking-space', re: /[\u00a0\u202f]/g, fix: ' ' },
]
const ALLOW = /text-check:\s*allow/
const SKIP = [/\.(png|jpe?g|gif|ico|webp|woff2?|ttf|otf|zip|gz|pdf|mp4|mov)$/i]
const esc = (s) => [...s].map((ch) => (ch.codePointAt(0) < 0x80 && ch >= ' ' ? ch : '\\u' + ch.codePointAt(0).toString(16).padStart(4, '0'))).join('')

/** Checks text. Returns findings [{ file, rule, line, col, text, fix }]. */
export function scanText(text, file = '') {
    const out = []
    if (text.startsWith('\ufeff')) out.push({ file, rule: 'bom', line: 1, col: 1, text: '\\ufeff', fix: '(remove)' })
    const lines = text.split('\n')
    for (let i = 0; i < lines.length; i++) {
        let line = lines[i].replace(/\r$/, '')
        if (i === 0) line = line.replace(/^\ufeff/, '')
        if (ALLOW.test(line)) continue
        const add = (rule, m, fix) => out.push({ file, rule, line: i + 1, col: m.index + 1, text: esc(m[0]), fix })
        for (const m of line.matchAll(MOJIBAKE)) { const r = demojibake(m[0]); if (r !== null) add('mojibake', m, r) }
        for (const m of line.matchAll(BROKEN_QUOTE)) add('mojibake', m, '"')
        for (const r of RULES) for (const m of line.matchAll(r.re)) add(r.id, m, r.fix === null ? `(manual: ${r.hint})` : r.fix === '' ? '(remove)' : esc(r.fix))
    }
    return out
}

/** Returns the repaired text. Lines with "text-check: allow" are kept as they are. */
export function fixText(text) {
    const fixLine = (line) => {
        if (ALLOW.test(line)) return line
        // Repeat for text that was mis-decoded more than once.
        for (let n = 0; n < 3; n++) {
            const next = line.replace(MOJIBAKE, (m) => demojibake(m) ?? m)
            if (next === line) break
            line = next
        }
        line = line.replace(BROKEN_QUOTE, '"')
        for (const r of RULES) if (r.fix !== null) line = line.replace(r.re, r.fix)
        return line
    }
    return text.replace(/^\ufeff/, '').split('\n').map((l) => {
        const cr = l.endsWith('\r')
        return fixLine(cr ? l.slice(0, -1) : l) + (cr ? '\r' : '')
    }).join('\n')
}

function git(args) {
    return execFileSync('git', args, { encoding: 'buffer', maxBuffer: 64 * 1024 * 1024 })
}

function main() {
    const staged = process.argv.includes('--staged')
    const fix = process.argv.includes('--fix')
    const files = (staged ? git(['diff', '--cached', '--name-only', '--diff-filter=ACMR']) : git(['ls-files'])).toString('utf8').split('\n').filter(Boolean)
    const findings = []
    const fixed = []
    for (const f of files) {
        if (SKIP.some((re) => re.test(f))) continue
        let buf
        try { buf = staged && !fix ? git(['show', `:${f}`]) : existsSync(f) ? readFileSync(f) : null } catch { continue }
        if (!buf || buf.includes(0)) continue // missing or binary
        let text
        try { text = strict.decode(buf) } catch {
            findings.push({ file: f, rule: 'not-utf8', line: 0, col: 0, text: 'file is not valid UTF-8', fix: '(manual: save it as UTF-8)' })
            continue
        }
        if (fix) {
            const out = fixText(text)
            if (out !== text) { writeFileSync(f, out, 'utf8'); fixed.push(f); text = out }
        }
        findings.push(...scanText(text, f))
    }
    if (fixed.length) console.log(`\u2714 Text check: repaired ${fixed.length} file(s): ${fixed.join(', ')}`)
    if (findings.length) {
        console.error(`\u2716 Text check: ${findings.length} problem(s)`)
        for (const x of findings.slice(0, 200)) console.error(`  ${x.file}:${x.line}:${x.col}  [${x.rule}]  ${x.text}  ->  ${x.fix}`)
        if (findings.length > 200) console.error(`  ... and ${findings.length - 200} more`)
        console.error('\nRun "npm run text:fix" to repair them automatically. Items marked "manual" need a person.')
        process.exit(1)
    }
    if (!fixed.length) console.log(`\u2714 Text check: ${files.length} file(s) clean${staged ? ' (staged)' : ''}`)
    if (fixed.length && staged) {
        console.error('Review the repaired files, then "git add" them and commit again.')
        process.exit(1)
    }
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) main()
