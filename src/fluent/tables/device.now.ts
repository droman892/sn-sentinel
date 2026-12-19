import '@servicenow/sdk/global'
import { Table, StringColumn, ChoiceColumn, ReferenceColumn, DateTimeColumn, IntegerColumn, BooleanColumn } from '@servicenow/sdk/core'

// A security device: card reader, door contact, camera, panel or sensor.
// device_id is the ID that the outside security system (access control, VMS) uses.
export const x_2362746_sentinel_device = Table({
    name: 'x_2362746_sentinel_device',
    label: 'Security Device',
    display: 'name',
    allowWebServiceAccess: true,
    actions: { read: true, create: true, update: true, delete: true },
    schema: {
        name: StringColumn({ label: 'Name', mandatory: true, maxLength: 100 }),
        device_id: StringColumn({ label: 'External Device ID', mandatory: true, maxLength: 60 }),
        site: ReferenceColumn({ label: 'Site', referenceTable: 'x_2362746_sentinel_site', mandatory: true }),
        location: StringColumn({ label: 'Location', maxLength: 120 }),
        device_type: ChoiceColumn({
            label: 'Device Type',
            dropdown: 'dropdown_with_none',
            choices: {
                card_reader: { label: 'Card Reader', sequence: 10 },
                door_contact: { label: 'Door Contact', sequence: 20 },
                camera: { label: 'Camera', sequence: 30 },
                panel: { label: 'Access Panel', sequence: 40 },
                intrusion_sensor: { label: 'Intrusion Sensor', sequence: 50 },
            },
        }),
        source_system: ChoiceColumn({
            label: 'Source System',
            dropdown: 'dropdown_with_none',
            choices: {
                access_control: { label: 'Access Control', sequence: 10 },
                video: { label: 'Video Management', sequence: 20 },
                intrusion: { label: 'Intrusion Detection', sequence: 30 },
            },
        }),
        status: ChoiceColumn({
            label: 'Status',
            dropdown: 'dropdown_without_none',
            default: 'online',
            choices: {
                online: { label: 'Online', sequence: 10 },
                degraded: { label: 'Degraded', sequence: 20 },
                offline: { label: 'Offline', sequence: 30 },
                maintenance: { label: 'In Maintenance', sequence: 40 },
            },
        }),
        last_heartbeat: DateTimeColumn({ label: 'Last Heartbeat' }),
        heartbeat_interval: IntegerColumn({ label: 'Heartbeat Interval (seconds)', default: '300', min: 30 }),
        // Demo only: set when a demo outage silences the device, cleared by its next heartbeat.
        demo_silenced: BooleanColumn({ label: 'Silenced (Demo)', default: false, readOnly: true }),
        ip_address: StringColumn({ label: 'IP Address', maxLength: 45 }),
        // Linked CMDB hardware CI (created and kept in sync by the business rule "Sync device to CMDB").
        configuration_item: ReferenceColumn({ label: 'Configuration Item', referenceTable: 'cmdb_ci', readOnly: true }),
    },
    index: [{ name: 'device_external_id_unique', unique: true, element: 'device_id' }],
})
