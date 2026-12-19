import '@servicenow/sdk/global'
import { Form, Formatter, default_view } from '@servicenow/sdk/core'


Form({
    table: 'x_2362746_sentinel_site',
    view: default_view,
    sections: [{
        caption: 'Site',
        content: [
            { layout: 'two-column', leftElements: [{ field: 'name', type: 'table_field' }, { field: 'code', type: 'table_field' }, { field: 'security_level', type: 'table_field' }, { field: 'risk_score', type: 'table_field' }], rightElements: [{ field: 'support_group', type: 'table_field' }, { field: 'utc_offset', type: 'table_field' }, { field: 'active', type: 'table_field' }] },
            { layout: 'two-column', leftElements: [{ field: 'address', type: 'table_field' }, { field: 'city', type: 'table_field' }], rightElements: [{ field: 'state', type: 'table_field' }] },
        ],
    }],
})

Form({
    table: 'x_2362746_sentinel_device',
    view: default_view,
    sections: [
        {
            caption: 'Device',
            content: [{ layout: 'two-column', leftElements: [{ field: 'name', type: 'table_field' }, { field: 'device_id', type: 'table_field' }, { field: 'site', type: 'table_field' }, { field: 'location', type: 'table_field' }], rightElements: [{ field: 'device_type', type: 'table_field' }, { field: 'source_system', type: 'table_field' }, { field: 'ip_address', type: 'table_field' }, { field: 'configuration_item', type: 'table_field' }] }],
        },
        {
            caption: 'Health',
            content: [{ layout: 'two-column', leftElements: [{ field: 'status', type: 'table_field' }, { field: 'last_heartbeat', type: 'table_field' }], rightElements: [{ field: 'heartbeat_interval', type: 'table_field' }] }],
        },
    ],
})

Form({
    table: 'x_2362746_sentinel_rule',
    view: default_view,
    sections: [{
        caption: 'Correlation Rule',
        content: [
            { layout: 'two-column', leftElements: [{ field: 'name', type: 'table_field' }, { field: 'alarm_type', type: 'table_field' }, { field: 'group_by', type: 'table_field' }, { field: 'incident_priority', type: 'table_field' }], rightElements: [{ field: 'active', type: 'table_field' }, { field: 'order', type: 'table_field' }, { field: 'threshold', type: 'table_field' }, { field: 'window_minutes', type: 'table_field' }] },
            { layout: 'two-column', leftElements: [{ field: 'time_condition', type: 'table_field' }], rightElements: [{ field: 'escalate_at', type: 'table_field' }, { field: 'escalate_priority', type: 'table_field' }] },
            { layout: 'one-column', elements: [{ field: 'description', type: 'table_field' }] },
        ],
    }],
})

Form({
    table: 'x_2362746_sentinel_alarm',
    view: default_view,
    sections: [
        {
            caption: 'Alarm Event',
            content: [{ layout: 'two-column', leftElements: [{ field: 'number', type: 'table_field' }, { field: 'alarm_type', type: 'table_field' }, { field: 'severity', type: 'table_field' }, { field: 'event_time', type: 'table_field' }, { field: 'external_event_id', type: 'table_field' }], rightElements: [{ field: 'state', type: 'table_field' }, { field: 'suppression_reason', type: 'table_field' }, { field: 'device', type: 'table_field' }, { field: 'site', type: 'table_field' }, { field: 'security_incident', type: 'table_field' }, { field: 'correlation_key', type: 'table_field' }] }],
        },
        {
            caption: 'Raw Payload',
            content: [{ layout: 'one-column', elements: [{ field: 'raw_payload', type: 'table_field' }] }],
        },
    ],
})

Form({
    table: 'x_2362746_sentinel_incident',
    view: default_view,
    sections: [
        {
            caption: 'Security Incident',
            content: [
                { layout: 'two-column', leftElements: [{ field: 'number', type: 'table_field' }, { field: 'site', type: 'table_field' }, { field: 'device', type: 'table_field' }, { field: 'alarm_type', type: 'table_field' }], rightElements: [{ field: 'state', type: 'table_field' }, { field: 'priority', type: 'table_field' }, { field: 'assignment_group', type: 'table_field' }, { field: 'assigned_to', type: 'table_field' }] },
                { layout: 'one-column', elements: [{ field: 'short_description', type: 'table_field' }, { field: 'summary', type: 'table_field' }, { field: 'description', type: 'table_field' }] },
            ],
        },
        {
            caption: 'Response',
            content: [{ layout: 'two-column', leftElements: [{ field: 'playbook', type: 'table_field' }, { field: 'acknowledged_at', type: 'table_field' }], rightElements: [{ field: 'steps_done', type: 'table_field' }, { field: 'steps_total', type: 'table_field' }] }],
        },
        {
            caption: 'Correlation',
            content: [{ layout: 'two-column', leftElements: [{ field: 'alarm_count', type: 'table_field' }, { field: 'first_alarm_time', type: 'table_field' }, { field: 'last_alarm_time', type: 'table_field' }, { field: 'priority_reason', type: 'table_field' }], rightElements: [{ field: 'correlation_rule', type: 'table_field' }, { field: 'coordinated', type: 'table_field' }, { field: 'combo_rule', type: 'table_field' }, { field: 'parent', type: 'table_field' }, { field: 'correlation_key', type: 'table_field' }] }],
        },
        {
            caption: 'Notes',
            content: [{ layout: 'one-column', elements: [{ field: 'work_notes', type: 'table_field' }] }],
        },
        {
            caption: 'Activity',
            content: [{ layout: 'one-column', elements: [{ type: 'formatter', formatterRef: Formatter.Activities_Filtered }] }],
        },
    ],
})

Form({
    table: 'x_2362746_sentinel_maint',
    view: default_view,
    sections: [
        {
            caption: 'Maintenance Task',
            content: [
                { layout: 'two-column', leftElements: [{ field: 'number', type: 'table_field' }, { field: 'device', type: 'table_field' }, { field: 'site', type: 'table_field' }, { field: 'reason', type: 'table_field' }, { field: 'offline_since', type: 'table_field' }], rightElements: [{ field: 'state', type: 'table_field' }, { field: 'priority', type: 'table_field' }, { field: 'assignment_group', type: 'table_field' }, { field: 'assigned_to', type: 'table_field' }] },
                { layout: 'one-column', elements: [{ field: 'short_description', type: 'table_field' }, { field: 'description', type: 'table_field' }] },
            ],
        },
        {
            caption: 'Notes',
            content: [{ layout: 'one-column', elements: [{ field: 'work_notes', type: 'table_field' }] }],
        },
        {
            caption: 'Activity',
            content: [{ layout: 'one-column', elements: [{ type: 'formatter', formatterRef: Formatter.Activities_Filtered }] }],
        },
    ],
})

Form({
    table: 'x_2362746_sentinel_combo',
    view: default_view,
    sections: [{
        caption: 'Coordinated Rule',
        content: [
            { layout: 'two-column', leftElements: [{ field: 'name', type: 'table_field' }, { field: 'first_type', type: 'table_field' }, { field: 'second_type', type: 'table_field' }], rightElements: [{ field: 'active', type: 'table_field' }, { field: 'window_minutes', type: 'table_field' }, { field: 'priority', type: 'table_field' }] },
            { layout: 'one-column', elements: [{ field: 'description', type: 'table_field' }] },
        ],
    }],
})

Form({
    table: 'x_2362746_sentinel_mwindow',
    view: default_view,
    sections: [{
        caption: 'Maintenance Window',
        content: [
            { layout: 'two-column', leftElements: [{ field: 'name', type: 'table_field' }, { field: 'site', type: 'table_field' }, { field: 'device', type: 'table_field' }], rightElements: [{ field: 'active', type: 'table_field' }, { field: 'start', type: 'table_field' }, { field: 'end', type: 'table_field' }] },
            { layout: 'one-column', elements: [{ field: 'reason', type: 'table_field' }] },
        ],
    }],
})

Form({
    table: 'x_2362746_sentinel_ingest',
    view: default_view,
    sections: [{
        caption: 'Ingest Log',
        content: [
            { layout: 'two-column', leftElements: [{ field: 'endpoint', type: 'table_field' }, { field: 'mode', type: 'table_field' }, { field: 'caller', type: 'table_field' }, { field: 'status_code', type: 'table_field' }, { field: 'duration_ms', type: 'table_field' }], rightElements: [{ field: 'received', type: 'table_field' }, { field: 'created', type: 'table_field' }, { field: 'duplicate', type: 'table_field' }, { field: 'rejected', type: 'table_field' }, { field: 'suppressed', type: 'table_field' }, { field: 'incidents_created', type: 'table_field' }] },
        ],
    }],
})
