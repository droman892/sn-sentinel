import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import { createHmac, createHash, randomBytes } from 'node:crypto'
import { sha256, toHex, utf8, hmacSha256Hex, sign, safeEqual, verifySignature, DEFAULT_WINDOW_SECONDS } from '../../src/server/security/hmac.ts'

const KEY = 'unit-test-key-not-a-secret'
const NOW = 1_800_000_000
const BODY = JSON.stringify([{ event_id: 'E1', door_id: 'D1', event_type: 'DOOR_FORCED_OPEN', note: 'café ✓ 🚪' }])

describe('SHA-256 / HMAC (pure implementation, runs on the instance)', () => {
    test('SHA-256 matches known vectors', () => {
        assert.equal(toHex(sha256(utf8(''))), 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855')
        assert.equal(toHex(sha256(utf8('abc'))), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad')
    })

    test('SHA-256 matches node:crypto for many lengths (padding edge cases 55/56/64 bytes)', () => {
        for (const n of [1, 55, 56, 63, 64, 65, 119, 120, 1000, 5000]) {
            const s = 'x'.repeat(n)
            assert.equal(toHex(sha256(utf8(s))), createHash('sha256').update(s).digest('hex'), `length ${n}`)
        }
    })

    test('UTF-8 encoding matches Buffer for accents, symbols and emoji (surrogate pairs)', () => {
        const s = 'café ✓ 🚪 漢字'
        assert.deepEqual(utf8(s), [...Buffer.from(s, 'utf8')])
    })

    test('HMAC matches RFC 4231 test case 2', () => {
        assert.equal(hmacSha256Hex('Jefe', 'what do ya want for nothing?'), '5bdcc146bf60754e6a042426089575c75a003f089d2739839dec58b964ec3843')
    })

    test('HMAC matches node:crypto for random keys, including keys longer than the block size', () => {
        for (let i = 0; i < 20; i++) {
            const key = randomBytes(10 + i * 7).toString('hex')
            const msg = randomBytes(i * 37).toString('base64') + BODY
            assert.equal(hmacSha256Hex(key, msg), createHmac('sha256', key).update(msg).digest('hex'))
        }
    })

    test('sign() covers timestamp + "." + body', () => {
        assert.equal(sign(KEY, NOW, BODY), 'sha256=' + createHmac('sha256', KEY).update(`${NOW}.${BODY}`).digest('hex'))
    })

    test('safeEqual compares exactly', () => {
        assert.equal(safeEqual('abc', 'abc'), true)
        assert.equal(safeEqual('abc', 'abd'), false)
        assert.equal(safeEqual('abc', 'abcd'), false)
    })
})

describe('verifySignature policy', () => {
    const base = { secret: KEY, body: BODY, nowSeconds: NOW, timestamp: String(NOW), signature: sign(KEY, NOW, BODY) }

    test('valid and fresh: accepted in required and optional mode', () => {
        assert.deepEqual(verifySignature({ ...base, mode: 'required' }), { ok: true, checked: true, reason: 'valid signature' })
        assert.equal(verifySignature({ ...base, mode: 'optional' }).ok, true)
    })

    test('upper-case hex and surrounding spaces are accepted', () => {
        assert.equal(verifySignature({ ...base, mode: 'required', signature: ' ' + base.signature.toUpperCase().replace('SHA256=', 'sha256=') + ' ' }).ok, true)
    })

    test('missing signature: refused in required mode, accepted in optional mode', () => {
        assert.equal(verifySignature({ ...base, mode: 'required', signature: '' }).ok, false)
        const o = verifySignature({ ...base, mode: 'optional', signature: '' })
        assert.equal(o.ok, true)
        assert.equal(o.checked, false)
    })

    test('unknown mode values behave like optional (safe default)', () => {
        assert.equal(verifySignature({ ...base, mode: 'banana', signature: '' }).ok, true)
        assert.equal(verifySignature({ ...base, mode: 'banana', signature: 'sha256=00' }).ok, false)
    })

    test('off: nothing is checked', () => {
        assert.equal(verifySignature({ ...base, mode: 'off', signature: 'sha256=bad' }).ok, true)
    })

    test('wrong key, changed body and changed timestamp are refused', () => {
        assert.equal(verifySignature({ ...base, mode: 'required', signature: sign('other', NOW, BODY) }).reason, 'signature does not match')
        assert.equal(verifySignature({ ...base, mode: 'required', body: BODY + ' ' }).ok, false)
        assert.equal(verifySignature({ ...base, mode: 'required', timestamp: String(NOW + 1), nowSeconds: NOW + 1 }).ok, false)
    })

    test('replay window: inside passes, outside fails, in both directions', () => {
        const at = (ts: number) => verifySignature({ ...base, mode: 'required', timestamp: String(ts), signature: sign(KEY, ts, BODY) })
        assert.equal(at(NOW - DEFAULT_WINDOW_SECONDS).ok, true)
        assert.equal(at(NOW - DEFAULT_WINDOW_SECONDS - 1).ok, false)
        assert.equal(at(NOW + DEFAULT_WINDOW_SECONDS + 1).ok, false)
        assert.match(at(NOW - 1000).reason, /replay window/)
    })

    test('a custom window is honored', () => {
        const ts = NOW - 30
        assert.equal(verifySignature({ ...base, mode: 'required', timestamp: String(ts), signature: sign(KEY, ts, BODY), windowSeconds: 10 }).ok, false)
    })

    test('malformed timestamps are refused', () => {
        for (const t of ['', 'abc', '12', '1800000000000']) {
            assert.match(verifySignature({ ...base, mode: 'required', timestamp: t }).reason, /Timestamp/)
        }
    })

    test('a signed request with no secret configured is refused', () => {
        assert.match(verifySignature({ ...base, mode: 'optional', secret: '' }).reason, /no webhook secret/)
    })
})
