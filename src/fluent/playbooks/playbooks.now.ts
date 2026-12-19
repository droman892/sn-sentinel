import '@servicenow/sdk/global'
import { BusinessRule, Record } from '@servicenow/sdk/core'
import { attachPlaybook, stampStep, rollUpStep } from '../../server/playbooks/playbooks'

// ---- Wiring ----
BusinessRule({
    $id: Now.ID['br_attach_playbook'],
    name: 'SN Sentinel - Attach response playbook',
    table: 'x_2362746_sentinel_incident',
    when: 'after',
    action: ['insert'],
    order: 300,
    script: attachPlaybook,
})

BusinessRule({
    $id: Now.ID['br_stamp_step'],
    name: 'SN Sentinel - Stamp response step',
    table: 'x_2362746_sentinel_rstep',
    when: 'before',
    action: ['update'],
    filterCondition: 'stateVALCHANGES',
    order: 100,
    script: stampStep,
})

BusinessRule({
    $id: Now.ID['br_rollup_step'],
    name: 'SN Sentinel - Roll up response step',
    table: 'x_2362746_sentinel_rstep',
    when: 'after',
    action: ['update'],
    filterCondition: 'stateVALCHANGES',
    order: 200,
    script: rollUpStep,
})

// ---- Standard operating procedures (baseline configuration; a SOC lead edits the steps) ----
Record({ $id: Now.ID['pb_door_forced'], table: 'x_2362746_sentinel_playbook', data: { name: 'Door forced open', alarm_type: 'door_forced', order: 100, active: true,
    description: 'Possible forced entry. Treat as a real intrusion until video proves otherwise.',
    steps: '1. Pull up live and recorded video for the door and confirm what forced it\n2. Call the site contact and confirm whether anyone is authorized on site\n3. If entry is not authorized, dispatch security or police and note the reference number\n4. Lock down adjacent doors from the access control system\n5. Record the outcome and attach the video clip reference' } })

Record({ $id: Now.ID['pb_door_held'], table: 'x_2362746_sentinel_playbook', data: { name: 'Door held open', alarm_type: 'door_held', order: 100, active: true,
    description: 'Usually a delivery or a propped door; repeated alarms can hide tailgating.',
    steps: '1. Check video: delivery, propped door, or tailgating?\n2. Ask the site contact to close or secure the door\n3. If tailgating is seen, identify the badge holder and notify the site security lead\n4. Confirm the door contact reports closed' } })

Record({ $id: Now.ID['pb_invalid_badge'], table: 'x_2362746_sentinel_playbook', data: { name: 'Repeated invalid badge', alarm_type: 'invalid_badge', order: 100, active: true,
    description: 'Repeated denied badges at one reader: a forgotten card, an expired credential, or a badge attack.',
    steps: '1. Look up the badge holder and their access level\n2. Check video at the reader for the person presenting the badge\n3. If the badge is lost or unknown, disable it in the access control system\n4. Inform the badge holder\'s manager or the site security lead' } })

Record({ $id: Now.ID['pb_tamper'], table: 'x_2362746_sentinel_playbook', data: { name: 'Device tamper', alarm_type: 'tamper', order: 100, active: true,
    description: 'A reader, panel or camera reports tamper. Could be vandalism or the first step of an intrusion.',
    steps: '1. Check nearby cameras for people at the device\n2. Confirm whether maintenance work is scheduled at the device\n3. If no work is scheduled, send a guard to inspect the device\n4. Open a maintenance task if the device is damaged' } })

Record({ $id: Now.ID['pb_motion'], table: 'x_2362746_sentinel_playbook', data: { name: 'Motion detected', alarm_type: 'motion', order: 100, active: true,
    description: 'Video or intrusion-panel motion in a protected area.',
    steps: '1. Verify on video: person, vehicle, animal, or environment\n2. If a person is seen after hours, call the site contact\n3. Dispatch security or police if the person is not authorized\n4. Record the outcome' } })

Record({ $id: Now.ID['pb_device_offline'], table: 'x_2362746_sentinel_playbook', data: { name: 'Device offline', alarm_type: 'device_offline', order: 100, active: true,
    description: 'An offline device is a blind spot.',
    steps: '1. Check the site for a network or power outage\n2. Confirm a maintenance task exists for the device\n3. Arrange temporary coverage (guard patrol or another camera) until the device is back' } })

Record({ $id: Now.ID['pb_coordinated'], table: 'x_2362746_sentinel_playbook', data: { name: 'Coordinated intrusion', alarm_type: 'coordinated', order: 100, active: true,
    description: 'Several related incidents at one site in a short time. Highest priority.',
    steps: '1. Review the child incidents and the sequence summary\n2. Verify the latest event on live video\n3. Dispatch security or police immediately and note the reference number\n4. Notify the site security lead and the on-call manager\n5. Keep the child incidents linked until the site is secured\n6. Write the after-action summary' } })
