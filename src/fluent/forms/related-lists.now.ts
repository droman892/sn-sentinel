import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

// Incident form -> Alarm Events that rolled up into it
const incidentLists = Record({ $id: Now.ID['rl_incident'], table: 'sys_ui_related_list', data: { name: 'x_2362746_sentinel_incident', view: 'Default view' } })
Record({ $id: Now.ID['rl_incident_steps'], table: 'sys_ui_related_list_entry', data: { list_id: incidentLists, position: 0, related_list: 'x_2362746_sentinel_rstep.security_incident' } })
Record({ $id: Now.ID['rl_incident_alarms'], table: 'sys_ui_related_list_entry', data: { list_id: incidentLists, position: 1, related_list: 'x_2362746_sentinel_alarm.security_incident' } })
Record({ $id: Now.ID['rl_incident_children'], table: 'sys_ui_related_list_entry', data: { list_id: incidentLists, position: 2, related_list: 'x_2362746_sentinel_incident.parent' } })

// Site form -> Devices, Security Incidents
const siteLists = Record({ $id: Now.ID['rl_site'], table: 'sys_ui_related_list', data: { name: 'x_2362746_sentinel_site', view: 'Default view' } })
Record({ $id: Now.ID['rl_site_devices'], table: 'sys_ui_related_list_entry', data: { list_id: siteLists, position: 0, related_list: 'x_2362746_sentinel_device.site' } })
Record({ $id: Now.ID['rl_site_incidents'], table: 'sys_ui_related_list_entry', data: { list_id: siteLists, position: 1, related_list: 'x_2362746_sentinel_incident.site' } })

// Device form -> Alarm Events, Maintenance Tasks
const deviceLists = Record({ $id: Now.ID['rl_device'], table: 'sys_ui_related_list', data: { name: 'x_2362746_sentinel_device', view: 'Default view' } })
Record({ $id: Now.ID['rl_device_alarms'], table: 'sys_ui_related_list_entry', data: { list_id: deviceLists, position: 0, related_list: 'x_2362746_sentinel_alarm.device' } })
Record({ $id: Now.ID['rl_device_maint'], table: 'sys_ui_related_list_entry', data: { list_id: deviceLists, position: 1, related_list: 'x_2362746_sentinel_maint.device' } })
