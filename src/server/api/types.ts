/**
 * Minimal typed view of the Scripted REST request/response objects that the handlers use.
 * (The platform objects have more members; these are the ones SN Sentinel relies on.)
 */
export interface RestRequest {
    body: { dataString: string }
    queryParams?: { [name: string]: string[] | string | undefined }
    pathParams?: { [name: string]: string | undefined }
    headers?: { [name: string]: string | undefined }
    getHeader?: (name: string) => string
}
export interface RestResponse {
    setStatus(code: number): void
    setBody(body: unknown): void
}

export function queryParam(req: RestRequest, name: string): string {
    const v = req.queryParams ? req.queryParams[name] : undefined
    return Array.isArray(v) ? String(v[0] || '') : String(v || '')
}

/** A request header (case-insensitive). Works with the platform request and with test mocks. */
export function header(req: RestRequest, name: string): string {
    const lower = name.toLowerCase()
    try {
        if (typeof req.getHeader === 'function') {
            const v = req.getHeader(lower)
            if (v) return String(v)
        }
    } catch (e) { /* fall back to the headers map */ }
    const h = req.headers || {}
    for (const k in h) {
        if (k.toLowerCase() === lower && h[k] !== undefined) return String(h[k])
    }
    return ''
}
