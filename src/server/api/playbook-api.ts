import { gs } from '@servicenow/glide'
import { RestRequest, RestResponse } from './types.ts'
import { changeStep } from '../playbooks/playbooks.ts'

function isAuthorized(): boolean {
    return gs.hasRole('x_2362746_sentinel.operator') || gs.hasRole('x_2362746_sentinel.admin')
}

/**
 * POST /api/x_2362746_sentinel/v1/sentinel/incidents/{incident}/steps/{step}
 * Body: { "action": "done" | "skipped" | "pending", "note": "..." }   (a note is required to skip)
 * Marks one playbook step. Business rules stamp who/when, update the incident's progress,
 * set Acknowledged At on the first step and write the work note.
 */
export function postStep(request: RestRequest, response: RestResponse) {
    if (!isAuthorized()) {
        response.setStatus(403)
        response.setBody({ error: 'Requires role x_2362746_sentinel.operator' })
        return
    }
    let body: { action?: unknown; note?: unknown } = {}
    try {
        // dataString can be read only once on the instance: read it into a variable first.
        const raw = request.body ? String(request.body.dataString || '') : ''
        body = raw ? JSON.parse(raw) : {}
    } catch (e) {
        response.setStatus(400)
        response.setBody({ error: 'Body must be valid JSON.' })
        return
    }
    const p = request.pathParams || {}
    const r = changeStep(String(p.incident || ''), String(p.step || ''), body.action, body.note)
    if (r.error) {
        response.setStatus(r.status || 400)
        response.setBody({ error: r.error })
        return
    }
    response.setStatus(200)
    response.setBody(r)
}
