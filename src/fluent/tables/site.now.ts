import '@servicenow/sdk/global'
import { Table, StringColumn, ChoiceColumn, ReferenceColumn, BooleanColumn, IntegerColumn } from '@servicenow/sdk/core'

// A physical location that the security team protects (HQ, warehouse, data center).
export const x_2362746_sentinel_site = Table({
    name: 'x_2362746_sentinel_site',
    label: 'Site',
    display: 'name',
    allowWebServiceAccess: true,
    actions: { read: true, create: true, update: true, delete: true },
    schema: {
        name: StringColumn({ label: 'Name', mandatory: true, maxLength: 100 }),
        code: StringColumn({ label: 'Site Code', mandatory: true, maxLength: 20 }),
        address: StringColumn({ label: 'Address', maxLength: 200 }),
        city: StringColumn({ label: 'City', maxLength: 80 }),
        state: StringColumn({ label: 'State / Region', maxLength: 80 }),
        security_level: ChoiceColumn({
            label: 'Security Level',
            dropdown: 'dropdown_without_none',
            default: 'medium',
            choices: {
                low: { label: 'Low', sequence: 10 },
                medium: { label: 'Medium', sequence: 20 },
                high: { label: 'High', sequence: 30 },
                critical: { label: 'Critical', sequence: 40 },
            },
        }),
        support_group: ReferenceColumn({ label: 'Security Team', referenceTable: 'sys_user_group' }),
        // Stand-in for a site security assessment score (0 = low risk, 100 = high risk). Changes incident priority.
        risk_score: IntegerColumn({ label: 'Risk Score (0-100)', default: '50', min: 0, max: 100 }),
        // Standard-time offset from UTC in hours (for example -5 for Raleigh). Used for business-hours rules. No DST.
        utc_offset: IntegerColumn({ label: 'UTC Offset (hours)', default: '-5', min: -12, max: 14 }),
        active: BooleanColumn({ label: 'Active', default: true }),
    },
    index: [{ name: 'site_code_unique', unique: true, element: 'code' }],
})
