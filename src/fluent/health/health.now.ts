import '@servicenow/sdk/global'
import { Record, ScriptAction, ScheduledScript, UiAction } from '@servicenow/sdk/core'
import { onHealthCheckEvent, runHealthCheckFromList } from '../../server/health/actions'

// Pattern: a scheduled job only fires an event. A Script Action (a typed module) does the work.
// This keeps the logic in testable TypeScript, because Scheduled Scripts cannot import modules.
Record({
    $id: Now.ID['event_health_check'],
    table: 'sysevent_register',
    data: {
        suffix: 'health_check',
        event_name: 'x_2362746_sentinel.health_check',
        description: 'Fired every 5 minutes to check security device heartbeats.',
        fired_by: 'Scheduled Script: SN Sentinel - Device health check',
        priority: 200,
    },
})

ScriptAction({
    $id: Now.ID['sa_health_check'],
    name: 'SN Sentinel - Run device health check',
    active: true,
    description: 'Marks devices offline after 2 missed heartbeats and opens maintenance tasks.',
    eventName: 'x_2362746_sentinel.health_check',
    order: 100,
    script: onHealthCheckEvent,
})

ScheduledScript({
    $id: Now.ID['job_health_check'],
    name: 'SN Sentinel - Device health check',
    active: true,
    frequency: 'periodically',
    executionInterval: Duration({ minutes: 5 }),
    script: `(function () { gs.eventQueue('x_2362746_sentinel.health_check', null, '', ''); })();`,
})

UiAction({
    $id: Now.ID['ua_run_health_check'],
    table: 'x_2362746_sentinel_device',
    actionName: 'x_2362746_sentinel_run_health_check',
    name: 'Run Health Check',
    hint: 'Check all device heartbeats now',
    roles: ['x_2362746_sentinel.operator'],
    list: { showBannerButton: true, style: 'primary' },
    script: runHealthCheckFromList,
})
