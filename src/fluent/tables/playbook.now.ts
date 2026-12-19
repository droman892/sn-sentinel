import '@servicenow/sdk/global'
import { Table, StringColumn, ChoiceColumn, IntegerColumn, BooleanColumn, MultiLineTextColumn, ReferenceColumn, DateTimeColumn } from '@servicenow/sdk/core'

const TYPES = {
    door_forced: { label: 'Door Forced Open', sequence: 10 },
    door_held: { label: 'Door Held Open', sequence: 20 },
    invalid_badge: { label: 'Invalid Badge', sequence: 30 },
    tamper: { label: 'Device Tamper', sequence: 40 },
    motion: { label: 'Motion Detected', sequence: 50 },
    device_offline: { label: 'Device Offline', sequence: 60 },
    coordinated: { label: 'Coordinated Intrusion', sequence: 70 },
}

// Response Playbook: the standard operating procedure (SOP) for one incident type.
// Steps are one per line, so a SOC lead can edit the SOP without a developer.
export const x_2362746_sentinel_playbook = Table({
    name: 'x_2362746_sentinel_playbook',
    label: 'Response Playbook',
    display: 'name',
    actions: { read: true, create: true, update: true, delete: true },
    schema: {
        name: StringColumn({ label: 'Name', mandatory: true, maxLength: 100 }),
        active: BooleanColumn({ label: 'Active', default: true }),
        alarm_type: ChoiceColumn({ label: 'Incident Type', mandatory: true, dropdown: 'dropdown_with_none', choices: TYPES }),
        order: IntegerColumn({ label: 'Order', default: '100', mandatory: true }),
        steps: MultiLineTextColumn({ label: 'Steps (one per line)', mandatory: true, maxLength: 4000 }),
        description: MultiLineTextColumn({ label: 'Description', maxLength: 1000 }),
    },
})

// Response Step: one SOP step on one incident. Who did it, when, and a note = the audit trail.
export const x_2362746_sentinel_rstep = Table({
    name: 'x_2362746_sentinel_rstep',
    label: 'Response Step',
    display: 'step',
    audit: true,
    actions: { read: true, create: true, update: true, delete: true },
    schema: {
        security_incident: ReferenceColumn({ label: 'Security Incident', referenceTable: 'x_2362746_sentinel_incident', mandatory: true }),
        playbook: ReferenceColumn({ label: 'Playbook', referenceTable: 'x_2362746_sentinel_playbook', readOnly: true }),
        order: IntegerColumn({ label: 'Step', default: '1', readOnly: true }),
        step: StringColumn({ label: 'Action', maxLength: 255, mandatory: true, readOnly: true }),
        state: ChoiceColumn({
            label: 'State',
            dropdown: 'dropdown_without_none',
            default: 'pending',
            choices: {
                pending: { label: 'Pending', sequence: 10 },
                done: { label: 'Done', sequence: 20 },
                skipped: { label: 'Skipped', sequence: 30 },
            },
        }),
        completed_by: ReferenceColumn({ label: 'Completed By', referenceTable: 'sys_user', readOnly: true }),
        completed_at: DateTimeColumn({ label: 'Completed At', readOnly: true }),
        note: StringColumn({ label: 'Note', maxLength: 500 }),
    },
})
