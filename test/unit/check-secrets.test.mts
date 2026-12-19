import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
// @ts-expect-error plain ES module without types
import { scanText, forbiddenFile } from '../../scripts/check-secrets.mjs'
// @ts-expect-error plain ES module without types
import { section } from '../../scripts/release-notes.mjs'

// Test inputs are assembled at run time, so this file itself never contains a real-looking secret.
const j = (...p: string[]) => p.join('')

describe('secret scanner', () => {
    const cases: [string, string][] = [
        ['github-token', j('const t = "gh', 'p_', 'A'.repeat(36), '"')],
        ['aws-access-key', j('AK', 'IA', 'ABCDEFGHIJKLMNOP')],
        ['private-key', j('-----BEGIN ', 'RSA PRIVATE KEY-----')],
        ['slack-webhook', j('https://hooks.', 'slack.com/services/T0001/B0002/', 'abcdefghijkl')],
        ['openai-key', j('sk-', 'proj-', 'a'.repeat(40))],
        ['jwt', j('ey', 'JhbGciOiJIUzI1NiJ9', '.ey', 'JzdWIiOiIxMjM0NTY3ODkwIn0', '.abcdefghijklmnop')],
        ['basic-auth-header', j("Authorization: 'Basic ", 'YWRtaW46c2VjcmV0cGFzcw==', "'")],
        ['url-with-password', j('https://admin:', 'hunter22', '@dev0000.service-now.com')],
        ['hardcoded-credential', j('password: "', 'Sup3r', 'Secret!"')],
        ['env-assignment', j('SN_PASS', 'WORD=', 'reallySecret123')],
    ]
    for (const [rule, line] of cases) {
        test(`finds ${rule}`, () => {
            const f = scanText(line, 'x.ts')
            assert.ok(f.some((x: { rule: string }) => x.rule === rule), JSON.stringify(f))
        })
    }

    test('findings are redacted', () => {
        const f = scanText(j('token = "', 'abcdefghijklmnopqrstuvwxyz', '"'))
        assert.ok(!f[0].text.includes('abcdefghijklmnopqrstuvwxyz'))
    })

    test('ignores env lookups, placeholders and allow-listed lines', () => {
        assert.deepEqual(scanText('const pwd = process.env.SN_PASSWORD'), [])
        assert.deepEqual(scanText(j('password: "', 'changeme', '"')), [])
        assert.deepEqual(scanText(j('SN_PASS', 'WORD=', '<your-password>')), [])
        assert.deepEqual(scanText(j('password: "', 'Sup3rSecret!', '" // secret-scan: allow')), [])
        assert.deepEqual(scanText('SN_PASSWORD: ${{ secrets.SN_PASSWORD }}'), [])
    })

    test('blocks files that must never be committed', () => {
        for (const f of ['.env', 'config/.env.local', 'key.pem', 'cert.p12', '.ssh/id_rsa', '.now/auth.json']) assert.equal(forbiddenFile(f), true, f)
        for (const f of ['.env.example', 'src/server/security/hmac.ts', 'README.md']) assert.equal(forbiddenFile(f), false, f)
    })
})

describe('release notes', () => {
    const log = '# Changelog\n\n## [Unreleased]\n\n## [1.1.0] - 2027-01-02\n### Added\n- B\n\n## [1.0.0] - 2026-12-18\n### Added\n- A\n\n[1.1.0]: https://x/compare\n'
    test('extracts one version', () => {
        assert.equal(section(log, '1.1.0'), '### Added\n- B')
        assert.equal(section(log, '1.0.0'), '### Added\n- A')
    })
    test('unknown version returns null', () => {
        assert.equal(section(log, '9.9.9'), null)
    })
})
