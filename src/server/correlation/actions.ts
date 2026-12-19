import { GlideRecord } from '@servicenow/glide'
import { correlate } from './engine.ts'

/** Script Action for event x_2362746_sentinel.correlate (async mode): correlates one stored alarm. */
export function onCorrelateEvent(current: GlideRecord) {
    if (current && current.getValue('state') === 'new' && !current.getValue('security_incident')) correlate(current)
}
