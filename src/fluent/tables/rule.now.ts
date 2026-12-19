import '@servicenow/sdk/global'
import { Table, StringColumn, ChoiceColumn, IntegerColumn, BooleanColumn, MultiLineTextColumn } from '@servicenow/sdk/core'

// Correlation rule: "If N alarms of this type occur on the same device/site within M minutes,
// create one Security Incident." Admins change rules here. No code change is necessary.
export const x_2362746_sentinel_rule = Table({
    name: 'x_2362746_sentinel_rule',
    label: 'Correlation Rule',
    display: 'name',
    actions: { read: true, create: true, update: true, delete: true },
    schema: {
        name: StringColumn({ label: 'Name', mandatory: true, maxLength: 100 }),
        active: BooleanColumn({ label: 'Active', default: true }),
        order: IntegerColumn({ label: 'Order', default: '100' }),
        alarm_type: ChoiceColumn({
            label: 'Alarm Type',
            mandatory: true,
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
        group_by: ChoiceColumn({
            label: 'Group Alarms By',
            dropdown: 'dropdown_without_none',
            default: 'device',
            choices: {
                device: { label: 'Device', sequence: 10 },
                site: { label: 'Site', sequence: 20 },
            },
        }),
        threshold: IntegerColumn({ label: 'Alarm Threshold', default: '1', min: 1, mandatory: true }),
        window_minutes: IntegerColumn({ label: 'Time Window (minutes)', default: '10', min: 1, mandatory: true }),
        incident_priority: ChoiceColumn({
            label: 'Incident Priority',
            dropdown: 'dropdown_without_none',
            default: '3',
            choices: {
                '1': { label: '1 - Critical', sequence: 1 },
                '2': { label: '2 - High', sequence: 2 },
                '3': { label: '3 - Moderate', sequence: 3 },
                '4': { label: '4 - Low', sequence: 4 },
            },
        }),
        time_condition: ChoiceColumn({
            label: 'Applies',
            dropdown: 'dropdown_without_none',
            default: 'any',
            choices: {
                any: { label: 'Any Time', sequence: 10 },
                after_hours: { label: 'After Hours Only', sequence: 20 },
                business_hours: { label: 'Business Hours Only', sequence: 30 },
            },
        }),
        escalate_at: IntegerColumn({ label: 'Escalate at Alarm Count (0 = Off)', default: '0', min: 0 }),
        escalate_priority: ChoiceColumn({
            label: 'Escalate to Priority',
            dropdown: 'dropdown_without_none',
            default: '1',
            choices: {
                '1': { label: '1 - Critical', sequence: 1 },
                '2': { label: '2 - High', sequence: 2 },
                '3': { label: '3 - Moderate', sequence: 3 },
            },
        }),
        description: MultiLineTextColumn({ label: 'Description', maxLength: 1000 }),
    },
})
