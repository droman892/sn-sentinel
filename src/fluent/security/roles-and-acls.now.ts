import '@servicenow/sdk/global'
import { Role, Acl } from '@servicenow/sdk/core'

// operator    = security operations center (SOC) user. Works alarms, incidents, maintenance tasks.
// admin       = configures sites, devices, correlation rules. Contains operator.
// integration = service account role for outside systems that post alarms and heartbeats.
export const operatorRole = Role({
    $id: Now.ID['role_operator'],
    name: 'x_2362746_sentinel.operator',
    description: 'SN Sentinel SOC operator: works alarms, security incidents and maintenance tasks.',
})

export const adminRole = Role({
    $id: Now.ID['role_admin'],
    name: 'x_2362746_sentinel.admin',
    description: 'SN Sentinel administrator: manages sites, devices and correlation rules.',
    containsRoles: [operatorRole],
})

export const integrationRole = Role({
    $id: Now.ID['role_integration'],
    name: 'x_2362746_sentinel.integration',
    description: 'SN Sentinel integration account: posts alarm events and device heartbeats through the REST API.',
})

Acl({ $id: Now.ID['acl_site_read'], type: 'record', table: 'x_2362746_sentinel_site', operation: 'read', roles: [operatorRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_device_read'], type: 'record', table: 'x_2362746_sentinel_device', operation: 'read', roles: [operatorRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_rule_read'], type: 'record', table: 'x_2362746_sentinel_rule', operation: 'read', roles: [operatorRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_alarm_read'], type: 'record', table: 'x_2362746_sentinel_alarm', operation: 'read', roles: [operatorRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_incident_read'], type: 'record', table: 'x_2362746_sentinel_incident', operation: 'read', roles: [operatorRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_maint_read'], type: 'record', table: 'x_2362746_sentinel_maint', operation: 'read', roles: [operatorRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_alarm_write'], type: 'record', table: 'x_2362746_sentinel_alarm', operation: 'write', roles: [operatorRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_alarm_create'], type: 'record', table: 'x_2362746_sentinel_alarm', operation: 'create', roles: [operatorRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_incident_write'], type: 'record', table: 'x_2362746_sentinel_incident', operation: 'write', roles: [operatorRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_incident_create'], type: 'record', table: 'x_2362746_sentinel_incident', operation: 'create', roles: [operatorRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_maint_write'], type: 'record', table: 'x_2362746_sentinel_maint', operation: 'write', roles: [operatorRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_maint_create'], type: 'record', table: 'x_2362746_sentinel_maint', operation: 'create', roles: [operatorRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_site_write'], type: 'record', table: 'x_2362746_sentinel_site', operation: 'write', roles: [adminRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_site_create'], type: 'record', table: 'x_2362746_sentinel_site', operation: 'create', roles: [adminRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_device_write'], type: 'record', table: 'x_2362746_sentinel_device', operation: 'write', roles: [adminRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_device_create'], type: 'record', table: 'x_2362746_sentinel_device', operation: 'create', roles: [adminRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_rule_write'], type: 'record', table: 'x_2362746_sentinel_rule', operation: 'write', roles: [adminRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_rule_create'], type: 'record', table: 'x_2362746_sentinel_rule', operation: 'create', roles: [adminRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_site_delete'], type: 'record', table: 'x_2362746_sentinel_site', operation: 'delete', roles: [adminRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_device_delete'], type: 'record', table: 'x_2362746_sentinel_device', operation: 'delete', roles: [adminRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_rule_delete'], type: 'record', table: 'x_2362746_sentinel_rule', operation: 'delete', roles: [adminRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_alarm_delete'], type: 'record', table: 'x_2362746_sentinel_alarm', operation: 'delete', roles: [adminRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_incident_delete'], type: 'record', table: 'x_2362746_sentinel_incident', operation: 'delete', roles: [adminRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_maint_delete'], type: 'record', table: 'x_2362746_sentinel_maint', operation: 'delete', roles: [adminRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_combo_read'], type: 'record', table: 'x_2362746_sentinel_combo', operation: 'read', roles: [operatorRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_combo_delete'], type: 'record', table: 'x_2362746_sentinel_combo', operation: 'delete', roles: [adminRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_mwindow_read'], type: 'record', table: 'x_2362746_sentinel_mwindow', operation: 'read', roles: [operatorRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_mwindow_delete'], type: 'record', table: 'x_2362746_sentinel_mwindow', operation: 'delete', roles: [adminRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_ingest_read'], type: 'record', table: 'x_2362746_sentinel_ingest', operation: 'read', roles: [operatorRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_ingest_delete'], type: 'record', table: 'x_2362746_sentinel_ingest', operation: 'delete', roles: [adminRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_combo_write'], type: 'record', table: 'x_2362746_sentinel_combo', operation: 'write', roles: [adminRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_combo_create'], type: 'record', table: 'x_2362746_sentinel_combo', operation: 'create', roles: [adminRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_mwindow_write'], type: 'record', table: 'x_2362746_sentinel_mwindow', operation: 'write', roles: [adminRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_mwindow_create'], type: 'record', table: 'x_2362746_sentinel_mwindow', operation: 'create', roles: [adminRole], adminOverrides: true })

// Response playbooks: operators read; admins (SOC leads) edit the SOPs.
Acl({ $id: Now.ID['acl_playbook_read'], type: 'record', table: 'x_2362746_sentinel_playbook', operation: 'read', roles: [operatorRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_playbook_write'], type: 'record', table: 'x_2362746_sentinel_playbook', operation: 'write', roles: [adminRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_playbook_create'], type: 'record', table: 'x_2362746_sentinel_playbook', operation: 'create', roles: [adminRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_playbook_delete'], type: 'record', table: 'x_2362746_sentinel_playbook', operation: 'delete', roles: [adminRole], adminOverrides: true })
// Response steps: operators work them; steps are created by the business rule and deleted only by admins.
Acl({ $id: Now.ID['acl_rstep_read'], type: 'record', table: 'x_2362746_sentinel_rstep', operation: 'read', roles: [operatorRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_rstep_write'], type: 'record', table: 'x_2362746_sentinel_rstep', operation: 'write', roles: [operatorRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_rstep_create'], type: 'record', table: 'x_2362746_sentinel_rstep', operation: 'create', roles: [adminRole], adminOverrides: true })
Acl({ $id: Now.ID['acl_rstep_delete'], type: 'record', table: 'x_2362746_sentinel_rstep', operation: 'delete', roles: [adminRole], adminOverrides: true })
