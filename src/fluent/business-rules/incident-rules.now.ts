import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { closeIncidentAlarms } from '../../server/business-rules/close-incident-alarms'

BusinessRule({
    $id: Now.ID['br_close_incident_alarms'],
    name: 'SN Sentinel - Close alarms when incident closes',
    table: 'x_2362746_sentinel_incident',
    when: 'after',
    action: ['update'],
    filterCondition: 'activeCHANGESTOfalse',
    order: 200,
    script: closeIncidentAlarms,
})
