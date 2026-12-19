import '@servicenow/sdk/global'
import { Table, StringColumn, ChoiceColumn, ReferenceColumn, DateTimeColumn, IntegerColumn, MultiLineTextColumn, BooleanColumn } from '@servicenow/sdk/core'

// The actionable record that operators work. Extends task: it gets assignment,
// state, priority, work notes and SLA support from the platform.
export const x_2362746_sentinel_incident = Table({
    name: 'x_2362746_sentinel_incident',
    label: 'Security Incident',
    extends: 'task',
    allowWebServiceAccess: true,
    actions: { read: true, create: true, update: true, delete: true },
    // Audited: every field change on a security incident is in the history (and SLA timing needs it).
    audit: true,
    autoNumber: { prefix: 'SSI', number: 1000, numberOfDigits: 7 },
    schema: {
        site: ReferenceColumn({ label: 'Site', referenceTable: 'x_2362746_sentinel_site' }),
        device: ReferenceColumn({ label: 'Device', referenceTable: 'x_2362746_sentinel_device' }),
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
                coordinated: { label: 'Coordinated Intrusion', sequence: 70 },
            },
        }),
        alarm_count: IntegerColumn({ label: 'Alarm Count', default: '0', readOnly: true }),
        first_alarm_time: DateTimeColumn({ label: 'First Alarm', readOnly: true }),
        last_alarm_time: DateTimeColumn({ label: 'Last Alarm', readOnly: true }),
        correlation_key: StringColumn({ label: 'Correlation Key', maxLength: 200, readOnly: true }),
        correlation_rule: ReferenceColumn({ label: 'Correlation Rule', referenceTable: 'x_2362746_sentinel_rule', readOnly: true }),
        combo_rule: ReferenceColumn({ label: 'Coordinated Rule', referenceTable: 'x_2362746_sentinel_combo', readOnly: true }),
        coordinated: BooleanColumn({ label: 'Coordinated Intrusion', default: false, readOnly: true }),
        summary: MultiLineTextColumn({ label: 'Incident Summary', maxLength: 4000, readOnly: true }),
        priority_reason: StringColumn({ label: 'Priority Reason', maxLength: 255, readOnly: true }),
        playbook: ReferenceColumn({ label: 'Response Playbook', referenceTable: 'x_2362746_sentinel_playbook', readOnly: true }),
        steps_total: IntegerColumn({ label: 'Playbook Steps', default: '0', readOnly: true }),
        steps_done: IntegerColumn({ label: 'Steps Completed', default: '0', readOnly: true }),
        acknowledged_at: DateTimeColumn({ label: 'Acknowledged At', readOnly: true }),
    },
})
