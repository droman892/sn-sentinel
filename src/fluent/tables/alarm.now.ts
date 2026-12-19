import '@servicenow/sdk/global'
import { Table, StringColumn, ChoiceColumn, ReferenceColumn, DateTimeColumn, JsonColumn } from '@servicenow/sdk/core'

// One raw event from an outside security system. Many alarms can roll up into one incident.
export const x_2362746_sentinel_alarm = Table({
    name: 'x_2362746_sentinel_alarm',
    label: 'Alarm Event',
    display: 'number',
    allowWebServiceAccess: true,
    actions: { read: true, create: true, update: true, delete: true },
    autoNumber: { prefix: 'ALM', number: 1000, numberOfDigits: 7 },
    schema: {
        number: StringColumn({ label: 'Number', readOnly: true, default: 'javascript:global.getNextObjNumberPadded();' }),
        external_event_id: StringColumn({ label: 'External Event ID', maxLength: 100 }),
        device: ReferenceColumn({ label: 'Device', referenceTable: 'x_2362746_sentinel_device' }),
        site: ReferenceColumn({ label: 'Site', referenceTable: 'x_2362746_sentinel_site' }),
        alarm_type: ChoiceColumn({
            label: 'Alarm Type',
            dropdown: 'dropdown_with_none',
            choices: {
                door_forced: { label: 'Door Forced Open', sequence: 10 },
                door_held: { label: 'Door Held Open', sequence: 20 },
                invalid_badge: { label: 'Invalid Badge', sequence: 30 },
                tamper: { label: 'Device Tamper', sequence: 40 },
                motion: { label: 'Motion Detected', sequence: 50 },
                device_offline: { label: 'Device Offline', sequence: 60 },
            },
        }),
        severity: ChoiceColumn({
            label: 'Severity',
            dropdown: 'dropdown_without_none',
            default: '3',
            choices: {
                '1': { label: '1 - Critical', sequence: 1 },
                '2': { label: '2 - High', sequence: 2 },
                '3': { label: '3 - Moderate', sequence: 3 },
                '4': { label: '4 - Low', sequence: 4 },
            },
        }),
        event_time: DateTimeColumn({ label: 'Event Time' }),
        state: ChoiceColumn({
            label: 'State',
            dropdown: 'dropdown_without_none',
            default: 'new',
            choices: {
                new: { label: 'New', sequence: 10 },
                correlated: { label: 'Correlated', sequence: 20 },
                suppressed: { label: 'Suppressed (below threshold)', sequence: 30 },
                duplicate: { label: 'Duplicate', sequence: 40 },
                closed: { label: 'Closed', sequence: 50 },
            },
        }),
        suppression_reason: ChoiceColumn({
            label: 'Suppression Reason',
            dropdown: 'dropdown_with_none',
            choices: {
                below_threshold: { label: 'Below Threshold', sequence: 10 },
                outside_schedule: { label: 'Outside Rule Schedule', sequence: 20 },
                maintenance_window: { label: 'Maintenance Window', sequence: 30 },
                flapping: { label: 'Device Flapping', sequence: 40 },
            },
        }),
        correlation_key: StringColumn({ label: 'Correlation Key', maxLength: 200 }),
        security_incident: ReferenceColumn({ label: 'Security Incident', referenceTable: 'x_2362746_sentinel_incident' }),
        raw_payload: JsonColumn({ label: 'Raw Payload' }),
    },
    index: [
        { name: 'alarm_external_event_id', unique: false, element: 'external_event_id' },
        { name: 'alarm_correlation_key', unique: false, element: 'correlation_key' },
    ],
})
