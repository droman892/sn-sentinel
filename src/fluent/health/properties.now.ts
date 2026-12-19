import '@servicenow/sdk/global'
import { Property } from '@servicenow/sdk/core'

// Demo mode: the health check sends a simulated heartbeat for every device that is not offline,
// because no real security devices are connected. Set to false when real devices send heartbeats.
Property({
    $id: Now.ID['prop_demo_mode'],
    name: 'x_2362746_sentinel.demo_mode',
    type: 'boolean',
    value: true,
    description: 'Demo mode: simulate heartbeats for every device that is not offline. Set to false when real devices send heartbeats.',
    roles: { read: ['x_2362746_sentinel.operator'], write: ['x_2362746_sentinel.admin'] },
})
