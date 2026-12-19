import '@servicenow/sdk/global'
import { Table, StringColumn, IntegerColumn, ChoiceColumn } from '@servicenow/sdk/core'

// One row per API call. Feeds the "API Health" panel (throughput, errors, latency). Purged after 30 days.
export const x_2362746_sentinel_ingest = Table({
    name: 'x_2362746_sentinel_ingest',
    label: 'Ingest Log',
    display: 'endpoint',
    actions: { read: true, create: true, update: false, delete: true },
    schema: {
        endpoint: StringColumn({ label: 'Endpoint', maxLength: 80 }),
        mode: ChoiceColumn({ label: 'Mode', dropdown: 'dropdown_without_none', default: 'sync', choices: { sync: { label: 'Sync', sequence: 10 }, async: { label: 'Async', sequence: 20 } } }),
        caller: StringColumn({ label: 'Caller', maxLength: 100 }),
        status_code: IntegerColumn({ label: 'HTTP Status', default: '200' }),
        received: IntegerColumn({ label: 'Received', default: '0' }),
        created: IntegerColumn({ label: 'Created', default: '0' }),
        duplicate: IntegerColumn({ label: 'Duplicates', default: '0' }),
        rejected: IntegerColumn({ label: 'Rejected', default: '0' }),
        suppressed: IntegerColumn({ label: 'Suppressed', default: '0' }),
        incidents_created: IntegerColumn({ label: 'Incidents Created', default: '0' }),
        duration_ms: IntegerColumn({ label: 'Duration (ms)', default: '0' }),
    },
})
