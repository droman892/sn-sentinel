import '@servicenow/sdk/global'
import { Record, ScriptAction, Property, Sla, EmailNotification, CrossScopePrivilege, BusinessRule } from '@servicenow/sdk/core'
import { onCorrelateEvent } from '../../server/correlation/actions'
import { syncDeviceToCmdb } from '../../server/cmdb/sync'

// ---------------------------------------------------------------- async correlation
Record({
    $id: Now.ID['event_correlate'],
    table: 'sysevent_register',
    data: {
        suffix: 'correlate',
        event_name: 'x_2362746_sentinel.correlate',
        table: 'x_2362746_sentinel_alarm',
        description: 'Correlates one alarm that the API stored in async mode (POST /alarms?mode=async).',
        fired_by: 'SN Sentinel alarm API',
        priority: 100,
    },
})

ScriptAction({
    $id: Now.ID['sa_correlate'],
    name: 'SN Sentinel - Correlate queued alarm',
    active: true,
    description: 'Async ingestion: runs the correlation engine for an alarm stored by POST /alarms?mode=async.',
    eventName: 'x_2362746_sentinel.correlate',
    order: 100,
    script: onCorrelateEvent,
})

// ---------------------------------------------------------------- properties
Property({
    $id: Now.ID['prop_flap_limit'],
    name: 'x_2362746_sentinel.flap.limit',
    type: 'integer',
    value: 20,
    description: 'A device that sends this many alarms in 10 minutes is "flapping": its alarms are suppressed and one maintenance task opens.',
    roles: { read: ['x_2362746_sentinel.operator'], write: ['x_2362746_sentinel.admin'] },
})
// Webhook signatures for POST /ingest/{format}. The SECRET is not defined here on purpose: it must never be in
// source control. An admin creates x_2362746_sentinel.webhook.secret on each instance (docs/WEBHOOK-SECURITY.md).
Property({
    $id: Now.ID['prop_webhook_mode'],
    name: 'x_2362746_sentinel.webhook.signature_mode',
    type: 'choicelist',
    choices: ['off', 'optional', 'required'],
    // Secure by default: every deploy sets required. Use optional only while moving a sender to signing.
    value: 'required',
    description: 'HMAC-SHA256 signatures on POST /ingest/{format}. off = no check; optional = check when signed; required = every request must be signed and fresh.',
    roles: { read: ['x_2362746_sentinel.admin'], write: ['x_2362746_sentinel.admin'] },
})
Property({
    $id: Now.ID['prop_webhook_window'],
    name: 'x_2362746_sentinel.webhook.replay_window_seconds',
    type: 'integer',
    value: 300,
    description: 'Webhook replay window: requests whose X-Sentinel-Timestamp is older or newer than this are refused.',
    roles: { read: ['x_2362746_sentinel.admin'], write: ['x_2362746_sentinel.admin'] },
})
Property({
    $id: Now.ID['prop_ai_endpoint'],
    name: 'x_2362746_sentinel.ai.endpoint',
    type: 'string',
    value: '',
    description: 'OPTIONAL. OpenAI-compatible /chat/completions URL that rewrites incident summaries. Empty = rule-based summaries only (default, no cost, no data leaves the instance).',
    roles: { read: ['x_2362746_sentinel.admin'], write: ['x_2362746_sentinel.admin'] },
})
Property({
    $id: Now.ID['prop_ai_model'],
    name: 'x_2362746_sentinel.ai.model',
    type: 'string',
    value: '',
    description: 'OPTIONAL. Model name for the AI endpoint.',
    roles: { read: ['x_2362746_sentinel.admin'], write: ['x_2362746_sentinel.admin'] },
})

// ---------------------------------------------------------------- SLAs (24x7 SOC, so no schedule)
Sla({
    $id: Now.ID['sla_p1_response'],
    name: 'SN Sentinel - P1 Response (15 min)',
    table: 'x_2362746_sentinel_incident',
    target: 'response',
    duration: Duration({ minutes: 15 }),
    scheduleSource: 'no_schedule',
    conditions: { start: 'priority=1^active=true', stop: 'assigned_toISNOTEMPTY', cancel: 'active=false^assigned_toISEMPTY' },
})
Sla({
    $id: Now.ID['sla_p2_response'],
    name: 'SN Sentinel - P2 Response (30 min)',
    table: 'x_2362746_sentinel_incident',
    target: 'response',
    duration: Duration({ minutes: 30 }),
    scheduleSource: 'no_schedule',
    conditions: { start: 'priority=2^active=true', stop: 'assigned_toISNOTEMPTY', cancel: 'active=false^assigned_toISEMPTY' },
})
Sla({
    $id: Now.ID['sla_p1_resolution'],
    name: 'SN Sentinel - P1 Resolution (4 h)',
    table: 'x_2362746_sentinel_incident',
    target: 'resolution',
    duration: Duration({ hours: 4 }),
    scheduleSource: 'no_schedule',
    conditions: { start: 'priority=1^active=true', stop: 'active=false' },
})

// ---------------------------------------------------------------- P1 notification to the SOC group
EmailNotification({
    $id: Now.ID['notif_p1'],
    table: 'x_2362746_sentinel_incident',
    name: 'SN Sentinel - Priority 1 security incident',
    description: 'Emails the assignment group when a security incident is created as, or escalated to, priority 1.',
    active: true,
    triggerConditions: { onRecordInsert: true, onRecordUpdate: true, condition: 'priority=1^priorityVALCHANGES' },
    recipientDetails: { recipientFields: ['assignment_group'] },
    emailContent: {
        subject: 'P1 SECURITY INCIDENT ${number}: ${short_description}',
        messageHtml: '<p><b>${short_description}</b></p><p>Site: ${site}<br/>Alarms: ${alarm_count}<br/>Priority: ${priority} (${priority_reason})</p><p>${summary}</p><p>${URI_REF}</p>',
    },
})

// ---------------------------------------------------------------- data retention (Table Cleaner)
Record({
    $id: Now.ID['flush_suppressed_alarms'],
    table: 'sys_auto_flush',
    data: { tablename: 'x_2362746_sentinel_alarm', matchfield: 'sys_created_on', age: 7776000, conditions: 'state=suppressed', active: true, description: 'SN Sentinel: delete suppressed (noise) alarms after 90 days.' },
})
Record({
    $id: Now.ID['flush_ingest_log'],
    table: 'sys_auto_flush',
    data: { tablename: 'x_2362746_sentinel_ingest', matchfield: 'sys_created_on', age: 2592000, conditions: '', active: true, description: 'SN Sentinel: delete API ingest log rows after 30 days.' },
})

// ---------------------------------------------------------------- CMDB sync (cross-scope access to cmdb_ci_hardware)
CrossScopePrivilege({ $id: Now.ID['xsp_hw_read'], operation: 'read', status: 'allowed', targetName: 'cmdb_ci_hardware', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_hw_write'], operation: 'write', status: 'allowed', targetName: 'cmdb_ci_hardware', targetScope: 'global', targetType: 'sys_db_object' })
CrossScopePrivilege({ $id: Now.ID['xsp_hw_create'], operation: 'create', status: 'allowed', targetName: 'cmdb_ci_hardware', targetScope: 'global', targetType: 'sys_db_object' })

BusinessRule({
    $id: Now.ID['br_device_cmdb'],
    name: 'SN Sentinel - Sync device to CMDB',
    table: 'x_2362746_sentinel_device',
    when: 'before',
    action: ['insert', 'update'],
    filterCondition: 'configuration_itemISEMPTY^ORnameVALCHANGES^ORip_addressVALCHANGES^ORstatusVALCHANGES^ORlocationVALCHANGES',
    order: 200,
    script: syncDeviceToCmdb,
})
