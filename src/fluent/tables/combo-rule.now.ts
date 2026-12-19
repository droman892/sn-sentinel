import '@servicenow/sdk/global'
import { Table, StringColumn, ChoiceColumn, IntegerColumn, BooleanColumn, MultiLineTextColumn } from '@servicenow/sdk/core'

const TYPES = {
    door_forced: { label: 'Door Forced Open', sequence: 10 },
    door_held: { label: 'Door Held Open', sequence: 20 },
    invalid_badge: { label: 'Invalid Badge', sequence: 30 },
    tamper: { label: 'Device Tamper', sequence: 40 },
    motion: { label: 'Motion Detected', sequence: 50 },
    device_offline: { label: 'Device Offline', sequence: 60 },
}

// Coordinated (cross-type) rule: "an incident of type A, then an incident of type B at the same site
// within N minutes" = one Coordinated Intrusion parent incident.
export const x_2362746_sentinel_combo = Table({
    name: 'x_2362746_sentinel_combo',
    label: 'Coordinated Rule',
    display: 'name',
    actions: { read: true, create: true, update: true, delete: true },
    schema: {
        name: StringColumn({ label: 'Name', mandatory: true, maxLength: 100 }),
        active: BooleanColumn({ label: 'Active', default: true }),
        first_type: ChoiceColumn({ label: 'First Incident Type', mandatory: true, dropdown: 'dropdown_with_none', choices: TYPES }),
        second_type: ChoiceColumn({ label: 'Then Incident Type', mandatory: true, dropdown: 'dropdown_with_none', choices: TYPES }),
        window_minutes: IntegerColumn({ label: 'Within (minutes)', default: '15', min: 1, mandatory: true }),
        priority: ChoiceColumn({
            label: 'Priority',
            dropdown: 'dropdown_without_none',
            default: '1',
            choices: { '1': { label: '1 - Critical', sequence: 1 }, '2': { label: '2 - High', sequence: 2 } },
        }),
        description: MultiLineTextColumn({ label: 'Description', maxLength: 1000 }),
    },
})
