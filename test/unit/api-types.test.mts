import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import { header, queryParam, type RestRequest } from '../../src/server/api/types.ts'

describe('REST request helpers', () => {
    const body = { dataString: '' }
    test('header() reads the platform getHeader() first', () => {
        const req: RestRequest = { body, getHeader: (n: string) => (n === 'x-sentinel-signature' ? 'sha256=ab' : '') }
        assert.equal(header(req, 'X-Sentinel-Signature'), 'sha256=ab')
    })
    test('header() falls back to the headers map, case-insensitive', () => {
        assert.equal(header({ body, headers: { 'X-Sentinel-Timestamp': '1800000000' } }, 'x-sentinel-timestamp'), '1800000000')
        assert.equal(header({ body, getHeader: () => '', headers: { 'x-a': 'b' } }, 'X-A'), 'b')
    })
    test('header() survives a getHeader() that throws and a missing map', () => {
        assert.equal(header({ body, getHeader: () => { throw new Error('x') } }, 'x-a'), '')
        assert.equal(header({ body }, 'x-a'), '')
    })
    test('queryParam() handles arrays, strings and missing values', () => {
        assert.equal(queryParam({ body, queryParams: { mode: ['async'] } }, 'mode'), 'async')
        assert.equal(queryParam({ body, queryParams: { mode: 'sync' } }, 'mode'), 'sync')
        assert.equal(queryParam({ body }, 'mode'), '')
    })
})
