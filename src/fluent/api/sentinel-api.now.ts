import '@servicenow/sdk/global'
import { RestApi } from '@servicenow/sdk/core'
import { postAlarms, postNativeEvents } from '../../server/api/alarm-api'
import { postHeartbeats, postHealthCheck } from '../../server/api/health-api'
import { getDashboard } from '../../server/api/dashboard-api'
import { postDemoReset, postDemoHistory, postDemoOutage } from '../../server/api/demo-api'
import { postStep } from '../../server/api/playbook-api'

// Base path: /api/x_2362746_sentinel/v1/sentinel
export const sentinelApi = RestApi({
    $id: Now.ID['sentinel_api'],
    name: 'SN Sentinel Integration API',
    serviceId: 'sentinel',
    consumes: 'application/json',
    produces: 'application/json',
    shortDescription: 'Inbound API for physical security systems (access control, video, intrusion).',
    versions: [{ $id: Now.ID['sentinel_api_v1'], version: 1, isDefault: true, shortDescription: 'Initial version' }],
    routes: [
        {
            $id: Now.ID['sentinel_api_post_alarms'],
            name: 'Post alarm events',
            path: '/alarms',
            method: 'POST',
            version: 1,
            script: postAlarms,
            shortDescription: 'Receive one alarm or a batch (max 200). ?mode=async answers 202 and correlates in the background.',
        },
        {
            $id: Now.ID['sentinel_api_post_native'],
            name: 'Post native security system events',
            path: '/ingest/{format}',
            method: 'POST',
            version: 1,
            script: postNativeEvents,
            shortDescription: 'Native events (format = access-control, vms, contact-id) converted by adapters, then correlated.',
        },
        {
            $id: Now.ID['sentinel_api_post_heartbeats'],
            name: 'Post device heartbeats',
            path: '/heartbeats',
            method: 'POST',
            version: 1,
            script: postHeartbeats,
            shortDescription: 'Receive one heartbeat or a batch. Brings offline devices back online and closes their maintenance tasks.',
        },
        {
            $id: Now.ID['sentinel_api_post_health_check'],
            name: 'Run device health check',
            path: '/health-check',
            method: 'POST',
            version: 1,
            script: postHealthCheck,
            shortDescription: 'Run the device health check now. Marks devices offline and opens maintenance tasks.',
        },
        {
            $id: Now.ID['sentinel_api_get_dashboard'],
            name: 'Get SOC dashboard data',
            path: '/dashboard',
            method: 'GET',
            version: 1,
            script: getDashboard,
            shortDescription: 'KPIs, open incidents, site device health and recent alarms for the SOC dashboard.',
        },
        {
            $id: Now.ID['sentinel_api_post_demo_reset'],
            name: 'Reset demo data',
            path: '/demo/reset',
            method: 'POST',
            version: 1,
            script: postDemoReset,
            shortDescription: 'Admin only. Deletes alarms, incidents, maintenance tasks and test devices. Keeps configuration.',
        },
        {
            $id: Now.ID['sentinel_api_post_demo_history'],
            name: 'Load sample history',
            path: '/demo/history',
            method: 'POST',
            version: 1,
            script: postDemoHistory,
            shortDescription: 'Admin only. Loads ~23 hours of sample alarms through the correlation engine.',
        },
        {
            $id: Now.ID['sentinel_api_post_demo_outage'],
            name: 'Simulate a device outage',
            path: '/demo/outage',
            method: 'POST',
            version: 1,
            script: postDemoOutage,
            shortDescription: 'Admin or integration. Simulates devices that stopped sending heartbeats, then runs the health check.',
        },
        {
            $id: Now.ID['sentinel_api_post_step'],
            name: 'Update a playbook step',
            path: '/incidents/{incident}/steps/{step}',
            method: 'POST',
            version: 1,
            script: postStep,
            shortDescription: 'Operator. Body { action: done | skipped | pending, note }. A note is required to skip. Updates progress and work notes.',
        },
    ],
})
