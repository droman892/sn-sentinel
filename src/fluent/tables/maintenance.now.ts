import '@servicenow/sdk/global'
import { Table, ChoiceColumn, ReferenceColumn, DateTimeColumn } from '@servicenow/sdk/core'

// Work order to repair a device that stopped sending heartbeats (Module 2: Device Health).
export const x_2362746_sentinel_maint = Table({
    name: 'x_2362746_sentinel_maint',
    label: 'Device Maintenance Task',
    extends: 'task',
    allowWebServiceAccess: true,
    actions: { read: true, create: true, update: true, delete: true },
    autoNumber: { prefix: 'SMT', number: 1000, numberOfDigits: 7 },
    schema: {
        device: ReferenceColumn({ label: 'Device', referenceTable: 'x_2362746_sentinel_device', mandatory: true }),
        site: ReferenceColumn({ label: 'Site', referenceTable: 'x_2362746_sentinel_site' }),
        reason: ChoiceColumn({
            label: 'Reason',
            dropdown: 'dropdown_without_none',
            default: 'offline',
            choices: {
                offline: { label: 'Missed Heartbeat (Offline)', sequence: 10 },
                degraded: { label: 'Degraded Performance', sequence: 20 },
                tamper: { label: 'Tamper Detected', sequence: 30 },
                flapping: { label: 'Device Flapping (Too Many Alarms)', sequence: 40 },
            },
        }),
        offline_since: DateTimeColumn({ label: 'Offline Since' }),
    },
})
