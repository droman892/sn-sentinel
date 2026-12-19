#!/usr/bin/env node
/**
 * Secret scanner for SN Sentinel (no dependencies).
 *
 *   node scripts/check-secrets.mjs            scan every file git tracks
 *   node scripts/check-secrets.mjs --staged   scan only staged changes (pre-commit hook)
 *
 * Exit 1 when a finding is not allow-listed. A line can be allow-listed with the comment
 * "secret-scan: allow" when it is a documented placeholder. CI also runs gitleaks over the full history.
 */
import { execFileSync } from 'node:child_process'
import { readFileSync, existsSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

export const RULES = [
    { id: 'private-key', re: /-----BEGIN (?:RSA |EC |OPENSSH |DSA |PGP )?PRIVATE KEY( BLOCK)?-----/ },
    { id: 'aws-access-key', re: /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/ },
    { id: 'github-token', re: /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{40,})\b/ },
    { id: 'slack-token', re: /\bxox[abposr]-[A-Za-z0-9-]{10,}\b/ },
    { id: 'slack-webhook', re: /https:\/\/hooks\.slack\.com\/services\/T[A-Z0-9]+\/B[A-Z0-9]+\/[A-Za-z0-9]+/ },
    { id: 'teams-webhook', re: /https:\/\/[a-z0-9-]+\.webhook\.office\.com\/webhookb2\/[^\s"']+/ },
    { id: 'openai-key', re: /\bsk-(?:proj-)?[A-Za-z0-9_-]{32,}\b/ },
    { id: 'google-api-key', re: /\bAIza[0-9A-Za-z_-]{35}\b/ },
    { id: 'jwt', re: /\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/ },
    { id: 'basic-auth-header', re: /Authorization['"]?\s*[:=]\s*['"`]Basic [A-Za-z0-9+/]{12,}={0,2}['"`]/i },
    { id: 'url-with-password', re: /\bhttps?:\/\/[^\s:/@'"]+:[^\s@/'"]{4,}@[^\s'"]+/ },
    { id: 'servicenow-session', re: /\b(?:glide_user_activity|glide_session_store|JSESSIONID)=[A-Za-z0-9%._-]{16,}/ },
    // password / secret / token assigned a literal value (not an env lookup, not a placeholder)
    { id: 'hardcoded-credential', re: /\b(?:password|passwd|pwd|secret|api[_-]?key|token|client[_-]?secret)\b["']?\s*[:=]\s*["'`]([^"'`\s$<>{}]{8,})["'`]/i, placeholder: true },
    { id: 'env-assignment', re: /^\s*(?:export\s+)?(?:SN_PASSWORD|SN_SDK_USER_PWD|SN_WEBHOOK_SECRET|[A-Z_]*(?:PASSWORD|SECRET|TOKEN))\s*=\s*["']?([^"'\s$]{6,})/, placeholder: true },
]

const PLACEHOLDER = /^(?:x+|\*+|changeme|change-me|your[_-].*|example.*|placeholder|redacted|dummy|test|<.*>|\.\.\.+)$/i
const ALLOW = /secret-scan:\s*allow/
// Files that must never be committed at all.
export const FORBIDDEN_FILES = [/(^|\/)\.env(\..+)?$/, /\.pem$/, /\.p12$/, /\.pfx$/, /(^|\/)id_(rsa|ed25519|ecdsa)$/, /(^|\/)\.now\//, /credentials\.json$/]
const SKIP = [/^package-lock\.json$/, /\.(png|jpe?g|gif|ico|woff2?|ttf|zip|gz)$/i, /^\.env\.example$/]

/** Scans text. Returns findings [{ rule, line, text }]. */
export function scanText(text, file = '') {
    const out = []
    const lines = text.split(/\r?\n/)
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i]
        if (ALLOW.test(line)) continue
        for (const r of RULES) {
            const m = line.match(r.re)
            if (!m) continue
            if (r.placeholder && m[1] && PLACEHOLDER.test(m[1])) continue
            out.push({ file, rule: r.id, line: i + 1, text: redact(line.trim()) })
        }
    }
    return out
}

export function forbiddenFile(path) {
    if (/(^|\/)\.env\.example$/.test(path)) return false
    return FORBIDDEN_FILES.some((re) => re.test(path))
}

function redact(s) {
    return s.replace(/([A-Za-z0-9+/_=-]{6})[A-Za-z0-9+/_=-]{6,}/g, '$1••••').slice(0, 160)
}

function git(args) {
    return execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
}

function main() {
    const staged = process.argv.includes('--staged')
    const files = (staged ? git(['diff', '--cached', '--name-only', '--diff-filter=ACMR']) : git(['ls-files'])).split('\n').filter(Boolean)
    const findings = []
    for (const f of files) {
        if (forbiddenFile(f)) { findings.push({ file: f, rule: 'forbidden-file', line: 0, text: 'this kind of file must not be committed' }); continue }
        if (SKIP.some((re) => re.test(f))) continue
        let text
        try { text = staged ? git(['show', `:${f}`]) : existsSync(f) ? readFileSync(f, 'utf8') : '' } catch { continue }
        if (text.includes('\u0000')) continue // binary
        findings.push(...scanText(text, f))
    }
    if (findings.length) {
        console.error(`✖ Secret scan: ${findings.length} finding(s)`)
        for (const x of findings) console.error(`  ${x.file}:${x.line}  [${x.rule}]  ${x.text}`)
        console.error('\nRemove the secret (and rotate it if it was ever pushed). For a documented placeholder, add the comment "secret-scan: allow" on that line.')
        process.exit(1)
    }
    console.log(`✔ Secret scan: ${files.length} file(s) clean${staged ? ' (staged)' : ''}`)
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) main()
