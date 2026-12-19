/**
 * Webhook signatures (pure: no Glide APIs, so the same code runs on the instance and in Node unit tests).
 *
 * A sender signs each request with a shared secret:
 *   X-Sentinel-Timestamp: <unix seconds>
 *   X-Sentinel-Signature: sha256=<hex HMAC-SHA256(secret, timestamp + "." + raw body)>
 *
 * The receiver recomputes the HMAC, compares in constant time, and refuses timestamps outside a
 * replay window. Signing the timestamp together with the body stops an attacker from re-using an old
 * signature with a new timestamp. (Alarm IDs are also de-duplicated, so a replay inside the window
 * cannot create a second incident.)
 */

export const SIGNATURE_HEADER = 'x-sentinel-signature'
export const TIMESTAMP_HEADER = 'x-sentinel-timestamp'
export const DEFAULT_WINDOW_SECONDS = 300
export type SignatureMode = 'off' | 'optional' | 'required'

const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]

/** UTF-8 bytes of a string (no TextEncoder on the instance). */
export function utf8(s: string): number[] {
    const out: number[] = []
    for (let i = 0; i < s.length; i++) {
        let c = s.charCodeAt(i)
        if (c >= 0xd800 && c <= 0xdbff && i + 1 < s.length) {
            const d = s.charCodeAt(i + 1)
            if (d >= 0xdc00 && d <= 0xdfff) { c = 0x10000 + ((c - 0xd800) << 10) + (d - 0xdc00); i++ }
        }
        if (c < 0x80) out.push(c)
        else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63))
        else if (c < 0x10000) out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63))
        else out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63))
    }
    return out
}

function rotr(x: number, n: number): number { return (x >>> n) | (x << (32 - n)) }

/** SHA-256 of a byte array. Returns 32 bytes. */
export function sha256(bytes: number[]): number[] {
    const h = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]
    const msg = bytes.slice()
    const bitLen = bytes.length * 8
    msg.push(0x80)
    while (msg.length % 64 !== 56) msg.push(0)
    const hi = Math.floor(bitLen / 0x100000000)
    msg.push((hi >>> 24) & 255, (hi >>> 16) & 255, (hi >>> 8) & 255, hi & 255)
    msg.push((bitLen >>> 24) & 255, (bitLen >>> 16) & 255, (bitLen >>> 8) & 255, bitLen & 255)
    const w = new Array<number>(64)
    for (let off = 0; off < msg.length; off += 64) {
        for (let i = 0; i < 16; i++) {
            const j = off + i * 4
            w[i] = ((msg[j] << 24) | (msg[j + 1] << 16) | (msg[j + 2] << 8) | msg[j + 3]) | 0
        }
        for (let i = 16; i < 64; i++) {
            const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3)
            const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10)
            w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0
        }
        let a = h[0], b = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], k = h[7]
        for (let i = 0; i < 64; i++) {
            const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)
            const ch = (e & f) ^ (~e & g)
            const t1 = (k + S1 + ch + K[i] + w[i]) | 0
            const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)
            const maj = (a & b) ^ (a & c) ^ (b & c)
            const t2 = (S0 + maj) | 0
            k = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0
        }
        h[0] = (h[0] + a) | 0; h[1] = (h[1] + b) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + d) | 0
        h[4] = (h[4] + e) | 0; h[5] = (h[5] + f) | 0; h[6] = (h[6] + g) | 0; h[7] = (h[7] + k) | 0
    }
    const out: number[] = []
    for (let i = 0; i < 8; i++) out.push((h[i] >>> 24) & 255, (h[i] >>> 16) & 255, (h[i] >>> 8) & 255, h[i] & 255)
    return out
}

export function toHex(bytes: number[]): string {
    let s = ''
    for (let i = 0; i < bytes.length; i++) s += (bytes[i] < 16 ? '0' : '') + bytes[i].toString(16)
    return s
}

/** HMAC-SHA256 (RFC 2104) as lowercase hex. */
export function hmacSha256Hex(secret: string, message: string): string {
    let key = utf8(secret)
    if (key.length > 64) key = sha256(key)
    while (key.length < 64) key.push(0)
    const ipad: number[] = [], opad: number[] = []
    for (let i = 0; i < 64; i++) { ipad.push(key[i] ^ 0x36); opad.push(key[i] ^ 0x5c) }
    const inner = sha256(ipad.concat(utf8(message)))
    return toHex(sha256(opad.concat(inner)))
}

/** The header value a sender puts in X-Sentinel-Signature. */
export function sign(secret: string, timestamp: string | number, body: string): string {
    return 'sha256=' + hmacSha256Hex(secret, String(timestamp) + '.' + body)
}

/** Compares two strings in time that does not depend on where they differ. */
export function safeEqual(a: string, b: string): boolean {
    if (a.length !== b.length) return false
    let diff = 0
    for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
    return diff === 0
}

export interface VerifyInput {
    mode: SignatureMode | string
    secret: string
    signature: string
    timestamp: string
    body: string
    nowSeconds: number
    windowSeconds?: number
}
export interface VerifyResult { ok: boolean; checked: boolean; reason: string }

/**
 * Decides whether a request may continue.
 *   off       - never checks.
 *   optional  - checks when a signature header is present; unsigned requests pass (Basic auth still applies).
 *   required  - every request must carry a valid, fresh signature.
 * A mode other than off with no secret configured refuses signed requests in required mode only,
 * because nothing can be verified.
 */
export function verifySignature(v: VerifyInput): VerifyResult {
    const mode = v.mode === 'required' || v.mode === 'off' ? v.mode : 'optional'
    if (mode === 'off') return { ok: true, checked: false, reason: 'signature checks are off' }
    const hasSig = !!(v.signature && v.signature.length)
    if (!hasSig) {
        return mode === 'required'
            ? { ok: false, checked: false, reason: 'missing X-Sentinel-Signature header' }
            : { ok: true, checked: false, reason: 'unsigned request accepted (optional mode)' }
    }
    if (!v.secret) return { ok: false, checked: true, reason: 'no webhook secret is configured on the instance' }
    if (!/^\d{9,11}$/.test(String(v.timestamp || ''))) return { ok: false, checked: true, reason: 'missing or invalid X-Sentinel-Timestamp header' }
    const window = v.windowSeconds && v.windowSeconds > 0 ? v.windowSeconds : DEFAULT_WINDOW_SECONDS
    const age = Math.abs(v.nowSeconds - parseInt(v.timestamp, 10))
    if (age > window) return { ok: false, checked: true, reason: 'timestamp outside the ' + window + ' s replay window' }
    const expected = sign(v.secret, v.timestamp, v.body)
    if (!safeEqual(expected, String(v.signature).trim().toLowerCase())) return { ok: false, checked: true, reason: 'signature does not match' }
    return { ok: true, checked: true, reason: 'valid signature' }
}
