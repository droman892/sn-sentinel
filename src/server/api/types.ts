/**
 * Minimal typed view of the Scripted REST request/response objects that the handlers use.
 * (The platform objects have more members; these are the ones SN Sentinel relies on.)
 */
export interface RestRequest {
    body: { dataString: string }
    queryParams?: { [name: string]: string[] | string | undefined }
    pathParams?: { [name: string]: string | undefined }
}
export interface RestResponse {
    setStatus(code: number): void
    setBody(body: unknown): void
}

export function queryParam(req: RestRequest, name: string): string {
    const v = req.queryParams ? req.queryParams[name] : undefined
    return Array.isArray(v) ? String(v[0] || '') : String(v || '')
}
