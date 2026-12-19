import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import dashboardPage from '../../client/index.html'

// Same $id as the template page, so the install replaces it instead of leaving it behind.
UiPage({
    $id: Now.ID['incident-manager-page'],
    endpoint: 'x_2362746_sentinel_dashboard.do',
    description: 'SN Sentinel SOC dashboard (React)',
    category: 'general',
    html: dashboardPage,
    direct: true,
})
