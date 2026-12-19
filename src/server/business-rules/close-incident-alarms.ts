import { GlideRecord } from '@servicenow/glide'

// When a Security Incident closes, close its alarms too, so the alarm queue stays clean.
export function closeIncidentAlarms(current: GlideRecord, previous: GlideRecord) {
    const alarms = new GlideRecord('x_2362746_sentinel_alarm')
    alarms.addQuery('security_incident', current.getUniqueValue())
    alarms.addQuery('state', '!=', 'closed')
    alarms.query()
    while (alarms.next()) {
        alarms.setValue('state', 'closed')
        alarms.update()
    }
}
