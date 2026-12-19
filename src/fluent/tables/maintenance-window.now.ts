import '@servicenow/sdk/global'
import { Table, StringColumn, ReferenceColumn, DateTimeColumn, BooleanColumn } from '@servicenow/sdk/core'

// Planned work (for example door hardware replacement). Alarms from the site or device during the
// window are suppressed with reason "Maintenance Window" and never become incidents.
export const x_2362746_sentinel_mwindow = Table({
    name: 'x_2362746_sentinel_mwindow',
    label: 'Maintenance Window',
    display: 'name',
    actions: { read: true, create: true, update: true, delete: true },
    schema: {
        name: StringColumn({ label: 'Name', mandatory: true, maxLength: 100 }),
        active: BooleanColumn({ label: 'Active', default: true }),
        site: ReferenceColumn({ label: 'Site', referenceTable: 'x_2362746_sentinel_site', mandatory: true }),
        device: ReferenceColumn({ label: 'Device (empty = whole site)', referenceTable: 'x_2362746_sentinel_device' }),
        start: DateTimeColumn({ label: 'Start', mandatory: true }),
        end: DateTimeColumn({ label: 'End', mandatory: true }),
        reason: StringColumn({ label: 'Reason', maxLength: 255 }),
    },
})
