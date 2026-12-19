import '@servicenow/sdk/global'
import { ApplicationMenu, Record } from '@servicenow/sdk/core'
import { operatorRole, adminRole } from '../security/roles-and-acls.now'

export const sentinelCategory = Record({
    $id: Now.ID['sentinel_app_category'],
    table: 'sys_app_category',
    data: { name: 'sn_sentinel', style: 'border-color: #1f3a5f; background-color: #e8eef6;' },
})

export const sentinelMenu = ApplicationMenu({
    $id: Now.ID['sentinel_menu'],
    title: 'SN Sentinel',
    hint: 'Physical security alarm correlation and device health',
    description: 'Turns raw security system alarms into actionable security incidents.',
    category: sentinelCategory,
    roles: [operatorRole],
    active: true,
})


Record({ $id: Now.ID['mod_dashboard'], table: 'sys_app_module', data: { title: 'SOC Dashboard', application: sentinelMenu, link_type: 'DIRECT', query: 'x_2362746_sentinel_dashboard.do', window_name: '_blank', roles: [operatorRole], active: true, order: 50 } })
Record({ $id: Now.ID['mod_sep_ops'], table: 'sys_app_module', data: { title: 'Operations', application: sentinelMenu, link_type: 'SEPARATOR', roles: [operatorRole], active: true, order: 100 } })
Record({ $id: Now.ID['mod_open_incidents'], table: 'sys_app_module', data: { title: 'Open Security Incidents', application: sentinelMenu, link_type: 'LIST', name: 'x_2362746_sentinel_incident', filter: 'active=true^ORDERBYpriority', roles: [operatorRole], active: true, order: 110 } })
Record({ $id: Now.ID['mod_all_incidents'], table: 'sys_app_module', data: { title: 'All Security Incidents', application: sentinelMenu, link_type: 'LIST', name: 'x_2362746_sentinel_incident', roles: [operatorRole], active: true, order: 120 } })
Record({ $id: Now.ID['mod_alarms_today'], table: 'sys_app_module', data: { title: 'Alarm Events (Today)', application: sentinelMenu, link_type: 'LIST', name: 'x_2362746_sentinel_alarm', filter: 'sys_created_onONToday@javascript:gs.beginningOfToday()@javascript:gs.endOfToday()^ORDERBYDESCsys_created_on', roles: [operatorRole], active: true, order: 130 } })
Record({ $id: Now.ID['mod_all_alarms'], table: 'sys_app_module', data: { title: 'All Alarm Events', application: sentinelMenu, link_type: 'LIST', name: 'x_2362746_sentinel_alarm', roles: [operatorRole], active: true, order: 140 } })

Record({ $id: Now.ID['mod_sep_health'], table: 'sys_app_module', data: { title: 'Device Health', application: sentinelMenu, link_type: 'SEPARATOR', roles: [operatorRole], active: true, order: 200 } })
Record({ $id: Now.ID['mod_offline_devices'], table: 'sys_app_module', data: { title: 'Offline Devices', application: sentinelMenu, link_type: 'LIST', name: 'x_2362746_sentinel_device', filter: 'status=offline^ORstatus=degraded', roles: [operatorRole], active: true, order: 210 } })
Record({ $id: Now.ID['mod_maint_open'], table: 'sys_app_module', data: { title: 'Open Maintenance Tasks', application: sentinelMenu, link_type: 'LIST', name: 'x_2362746_sentinel_maint', filter: 'active=true', roles: [operatorRole], active: true, order: 220 } })

Record({ $id: Now.ID['mod_sep_config'], table: 'sys_app_module', data: { title: 'Configuration', application: sentinelMenu, link_type: 'SEPARATOR', roles: [adminRole], active: true, order: 300 } })
Record({ $id: Now.ID['mod_sites'], table: 'sys_app_module', data: { title: 'Sites', application: sentinelMenu, link_type: 'LIST', name: 'x_2362746_sentinel_site', roles: [operatorRole], active: true, order: 310 } })
Record({ $id: Now.ID['mod_devices'], table: 'sys_app_module', data: { title: 'Security Devices', application: sentinelMenu, link_type: 'LIST', name: 'x_2362746_sentinel_device', roles: [operatorRole], active: true, order: 320 } })
Record({ $id: Now.ID['mod_combos'], table: 'sys_app_module', data: { title: 'Coordinated Rules', application: sentinelMenu, link_type: 'LIST', name: 'x_2362746_sentinel_combo', roles: [adminRole], active: true, order: 340 } })
Record({ $id: Now.ID['mod_mwindows'], table: 'sys_app_module', data: { title: 'Maintenance Windows', application: sentinelMenu, link_type: 'LIST', name: 'x_2362746_sentinel_mwindow', filter: 'ORDERBYDESCstart', roles: [operatorRole], active: true, order: 350 } })
Record({ $id: Now.ID['mod_ingest'], table: 'sys_app_module', data: { title: 'API Ingest Log', application: sentinelMenu, link_type: 'LIST', name: 'x_2362746_sentinel_ingest', filter: 'ORDERBYDESCsys_created_on', roles: [adminRole], active: true, order: 360 } })
Record({ $id: Now.ID['mod_rules'], table: 'sys_app_module', data: { title: 'Correlation Rules', application: sentinelMenu, link_type: 'LIST', name: 'x_2362746_sentinel_rule', filter: 'ORDERBYorder', roles: [adminRole], active: true, order: 330 } })
Record({ $id: Now.ID['mod_playbooks'], table: 'sys_app_module', data: { title: 'Response Playbooks', application: sentinelMenu, link_type: 'LIST', name: 'x_2362746_sentinel_playbook', filter: 'ORDERBYalarm_type', roles: [operatorRole], active: true, order: 345 } })
Record({ $id: Now.ID['mod_steps_pending'], table: 'sys_app_module', data: { title: 'My Pending Playbook Steps', application: sentinelMenu, link_type: 'LIST', name: 'x_2362746_sentinel_rstep', filter: 'state=pending^security_incident.active=true^security_incident.assigned_to=javascript:gs.getUserID()^ORDERBYsecurity_incident', roles: [operatorRole], active: true, order: 115 } })
