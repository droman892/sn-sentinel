/** Pure CMDB mapping (unit tested). Device status → cmdb_ci operational_status. */
export function operationalStatus(deviceStatus: string): string {
    switch (deviceStatus) {
        case 'online': return '1'      // Operational
        case 'degraded': return '1'    // Operational (with a warning on the device)
        case 'offline': return '2'     // Non-Operational
        case 'maintenance': return '3' // Repair in Progress
        default: return '1'
    }
}

export function ciDescription(deviceType: string, location: string, siteName: string): string {
    const type = (deviceType || 'security device').replace(/_/g, ' ')
    return 'SN Sentinel ' + type + (location ? ' at ' + location : '') + (siteName ? ' (' + siteName + ')' : '')
}
