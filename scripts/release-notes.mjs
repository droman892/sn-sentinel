#!/usr/bin/env node
/**
 * Prints the CHANGELOG.md section for one version (used by the release workflow for the GitHub Release body).
 *   node scripts/release-notes.mjs 1.0.0
 */
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

export function section(changelog, version) {
    const lines = changelog.split(/\r?\n/)
    const start = lines.findIndex((l) => new RegExp(`^## \\[${version.replace(/\./g, '\\.')}\\]`).test(l))
    if (start < 0) return null
    let end = lines.findIndex((l, i) => i > start && /^## \[/.test(l))
    if (end < 0) end = lines.length
    return lines.slice(start + 1, end).filter((l) => !/^\[[^\]]+\]:\s*http/.test(l)).join('\n').trim()
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
    const v = (process.argv[2] || '').replace(/^v/, '')
    const notes = section(readFileSync('CHANGELOG.md', 'utf8'), v)
    if (!notes) { console.error(`No "## [${v}]" section in CHANGELOG.md`); process.exit(1) }
    console.log(notes)
}
