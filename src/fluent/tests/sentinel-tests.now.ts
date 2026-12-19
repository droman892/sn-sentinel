import '@servicenow/sdk/global'
import { Test, TestSuite } from '@servicenow/sdk/core'
import { operatorRole, adminRole } from '../security/roles-and-acls.now'

export const correlationTest = Test({
    $id: Now.ID['atf_correlation'],
    name: 'SN Sentinel - Correlation engine end to end',
    description: 'As an app admin, creates a test site, 2 doors and a "door held x2 in 10 min" rule, then sends alarms through ingestAlarm. Asserts: 1st alarm suppressed; 2nd creates one incident with alarm_count=2, priority 2, rule, site and assignment group; 3rd attaches; duplicate ID ignored; other device and late alarms do not join; bad type rejected; unknown device not correlated; closing the incident closes its alarms (business rule).',
    failOnServerError: true,
}, (atf) => {
    atf.server.createUser({ $id: Now.ID['atf_correlation_user'], firstName: 'ATF', lastName: 'Sentinel Admin', roles: [adminRole] })
    atf.server.runServerSideScript({ $id: Now.ID['atf_correlation_script'], jasmineVersion: '3.1', script: Now.include('./scripts/correlation.atf.js') })
})

export const healthTest = Test({
    $id: Now.ID['atf_health'],
    name: 'SN Sentinel - Device health end to end',
    description: 'As an app admin, creates a silent sensor (last heartbeat 30 min ago) at a critical site, a healthy camera and a device in maintenance. Asserts: the sensor goes offline with one High-priority maintenance task, a device that is overdue only because the job ran late stays online in demo mode (no mass outage), no duplicate on a second check, the healthy and maintenance devices are unchanged, and a heartbeat recovers the sensor and closes its task.',
    failOnServerError: true,
}, (atf) => {
    atf.server.createUser({ $id: Now.ID['atf_health_user'], firstName: 'ATF', lastName: 'Sentinel Admin', roles: [adminRole] })
    atf.server.runServerSideScript({ $id: Now.ID['atf_health_script'], jasmineVersion: '3.1', script: Now.include('./scripts/health.atf.js') })
})

export const apiTest = Test({
    $id: Now.ID['atf_api'],
    name: 'SN Sentinel - REST API validation',
    description: 'As an app admin, calls the REST handlers with mock requests. Asserts 400 for invalid JSON, empty batches, batches over 200 and all-invalid alarms, and 200 with KPIs, sites and feed for the dashboard.',
    failOnServerError: true,
}, (atf) => {
    atf.server.createUser({ $id: Now.ID['atf_api_user'], firstName: 'ATF', lastName: 'Sentinel Admin', roles: [adminRole] })
    atf.server.runServerSideScript({ $id: Now.ID['atf_api_script'], jasmineVersion: '3.1', script: Now.include('./scripts/api.atf.js') })
})

export const authTest = Test({
    $id: Now.ID['atf_api_auth'],
    name: 'SN Sentinel - API refuses users without a role',
    description: 'As a test user with no SN Sentinel role, calls all 9 REST handlers and asserts each returns 403 (negative side of the role checks).',
    failOnServerError: true,
}, (atf) => {
    atf.server.createUser({ $id: Now.ID['atf_auth_user'], firstName: 'ATF', lastName: 'No Role' })
    atf.server.runServerSideScript({ $id: Now.ID['atf_auth_script'], jasmineVersion: '3.1', script: Now.include('./scripts/api-noauth.atf.js') })
})

export const aclTest = Test({
    $id: Now.ID['atf_acl'],
    name: 'SN Sentinel - Operators cannot change configuration',
    description: 'As a test user with only x_2362746_sentinel.operator, inserting a Site and a Correlation Rule is refused (admin-only create ACLs), while inserting an Alarm Event succeeds (operator create ACL).',
    failOnServerError: true,
}, (atf) => {
    atf.server.createUser({ $id: Now.ID['atf_acl_user'], firstName: 'ATF', lastName: 'Sentinel Operator', roles: [operatorRole] })
    atf.server.recordInsert({ $id: Now.ID['atf_acl_site'], table: 'x_2362746_sentinel_site', fieldValues: { name: 'ATF ACL Site', code: 'ATF-ACL' }, assert: 'record_not_inserted' })
    atf.server.recordInsert({ $id: Now.ID['atf_acl_rule'], table: 'x_2362746_sentinel_rule', fieldValues: { name: 'ATF ACL Rule', alarm_type: 'motion', threshold: 1, window_minutes: 5 }, assert: 'record_not_inserted' })
    atf.server.recordInsert({ $id: Now.ID['atf_acl_alarm'], table: 'x_2362746_sentinel_alarm', fieldValues: { alarm_type: 'motion', external_event_id: 'ATF-ACL-1' }, assert: 'record_successfully_inserted' })
})

export const advancedTest = Test({
    $id: Now.ID['atf_advanced'],
    name: 'SN Sentinel - Advanced correlation',
    description: 'As an app admin, uses its own rules (order -1000) on test devices. Asserts: badge attack + forced door at one site creates a P1 Coordinated Intrusion parent with both children and a sequence summary; summaries count badges; door-held escalates P3 to P1 at 3 alarms; a risk-90 site raises P2 to P1 with a reason; an alarm outside every rule schedule is suppressed (outside_schedule); an active maintenance window suppresses alarms; 21 alarms in 10 min mark a device flapping with one task; duplicate open incidents merge into the oldest; async alarms stay new until the Script Action correlates them.',
    failOnServerError: true,
}, (atf) => {
    atf.server.createUser({ $id: Now.ID['atf_advanced_user'], firstName: 'ATF', lastName: 'Sentinel Admin', roles: [adminRole] })
    atf.server.runServerSideScript({ $id: Now.ID['atf_advanced_script'], jasmineVersion: '3.1', script: Now.include('./scripts/advanced.atf.js') })
})

export const integrationsTest = Test({
    $id: Now.ID['atf_integrations'],
    name: 'SN Sentinel - Integrations, heartbeats and CMDB',
    description: 'As an app admin: an access-control DOOR_FORCED_OPEN event through POST /ingest/access-control creates an incident; unsupported events are rejected; unknown formats return 404; the ingest log records the call; an old heartbeat is ignored as stale; simulated silence takes a device offline; a new device gets a cmdb_ci_hardware CI with its name and IP, and the CI becomes Non-Operational when the device goes offline.',
    failOnServerError: true,
}, (atf) => {
    atf.server.createUser({ $id: Now.ID['atf_integrations_user'], firstName: 'ATF', lastName: 'Sentinel Admin', roles: [adminRole] })
    atf.server.runServerSideScript({ $id: Now.ID['atf_integrations_script'], jasmineVersion: '3.1', script: Now.include('./scripts/integrations.atf.js') })
})

export const playbooksTest = Test({
    $id: Now.ID['atf_playbooks'],
    name: 'SN Sentinel - Response playbooks',
    description: 'As an app admin: a new incident gets its playbook steps (lowest order wins; numbering and blank lines removed); completing a step stamps the user and time, sets Acknowledged At and writes a work note; skipping needs a note (REST and form/list edits); unknown actions, foreign steps and closed incidents are refused (400/404/409); reopening clears the stamp; types with no playbook get no steps.',
    failOnServerError: true,
}, (atf) => {
    atf.server.createUser({ $id: Now.ID['atf_playbooks_user'], firstName: 'ATF', lastName: 'Sentinel Admin', roles: [adminRole] })
    atf.server.runServerSideScript({ $id: Now.ID['atf_playbooks_script'], jasmineVersion: '3.1', script: Now.include('./scripts/playbooks.atf.js') })
})

export const webhookTest = Test({
    $id: Now.ID['atf_webhook'],
    name: 'SN Sentinel - Webhook signatures',
    description: 'As an app admin, with a random per-run signing key: in required mode a fresh valid HMAC-SHA256 signature passes; missing, wrong-key, changed-body and stale (replay) requests return 401 and are logged; optional mode accepts unsigned requests but still refuses bad signatures; off mode skips the check.',
    failOnServerError: true,
}, (atf) => {
    atf.server.createUser({ $id: Now.ID['atf_webhook_user'], firstName: 'ATF', lastName: 'Sentinel Admin', roles: [adminRole] })
    atf.server.runServerSideScript({ $id: Now.ID['atf_webhook_script'], jasmineVersion: '3.1', script: Now.include('./scripts/webhook.atf.js') })
})

export const sentinelSuite = TestSuite({
    $id: Now.ID['atf_suite'],
    name: 'SN Sentinel - Full regression',
    description: 'All SN Sentinel ATF tests. CI runs this suite after every deploy to the instance.',
    tests: [correlationTest, advancedTest, healthTest, integrationsTest, apiTest, authTest, aclTest, playbooksTest, webhookTest],
})
