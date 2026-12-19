import { gs, GlideRecord } from '@servicenow/glide'
import { operationalStatus, ciDescription } from './rules.ts'

/**
 * Business rule (before insert/update on Security Device): keep a CMDB hardware CI for each device.
 * The CI makes the device visible to the rest of ServiceNow (impact analysis, asset and change processes).
 */
export function syncDeviceToCmdb(current: GlideRecord, previous: GlideRecord) {
    try {
        const ci = new GlideRecord('cmdb_ci_hardware')
        const existing = current.getValue('configuration_item') as string
        const found = existing ? ci.get(existing) : false
        if (!found) ci.initialize()
        ci.setValue('name', current.getValue('name') + ' (' + current.getValue('device_id') + ')')
        ci.setValue('ip_address', current.getValue('ip_address'))
        ci.setValue('asset_tag', current.getValue('device_id'))
        ci.setValue('operational_status', operationalStatus(current.getValue('status') as string))
        ci.setValue('short_description', ciDescription(current.getValue('device_type') as string, current.getValue('location') as string, current.getDisplayValue('site')))
        const id = found ? (ci.update(), existing) : ci.insert()
        if (id && !found) current.setValue('configuration_item', id)
    } catch (e) {
        // CMDB sync must never block the security device record.
        gs.warn('SN Sentinel: CMDB sync failed for ' + current.getValue('device_id') + ': ' + e)
    }
}
