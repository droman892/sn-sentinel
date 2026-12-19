import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import { parseSteps, progress, validateChange, workNote, isStepState, MAX_STEPS, MAX_STEP_LENGTH } from '../../src/server/playbooks/rules.ts'

describe('playbook rules', () => {
    test('parseSteps removes numbering, bullets and blank lines', () => {
        assert.deepEqual(parseSteps('1. Check video\n\n2) Call site\r\n- Dispatch\n* Lock doors\n• Record outcome\n   '), ['Check video', 'Call site', 'Dispatch', 'Lock doors', 'Record outcome'])
    })

    test('parseSteps keeps text that only starts with a number', () => {
        assert.deepEqual(parseSteps('24/7 desk: call the guard'), ['24/7 desk: call the guard'])
    })

    test('parseSteps handles empty input', () => {
        assert.deepEqual(parseSteps(''), [])
        assert.deepEqual(parseSteps(undefined as unknown as string), [])
    })

    test('parseSteps limits the count and the length', () => {
        assert.equal(parseSteps(Array.from({ length: 40 }, (_, i) => `step ${i}`).join('\n')).length, MAX_STEPS)
        const long = parseSteps('a'.repeat(400))[0]
        assert.equal(long.length, MAX_STEP_LENGTH)
        assert.ok(long.endsWith('…'))
    })

    test('progress counts done and skipped as handled', () => {
        assert.deepEqual(progress(['done', 'skipped', 'pending', 'pending']), { done: 1, skipped: 1, total: 4, pct: 50, complete: false })
        assert.equal(progress(['done', 'skipped']).complete, true)
        assert.deepEqual(progress([]), { done: 0, skipped: 0, total: 0, pct: 0, complete: false })
    })

    test('validateChange: valid actions, skip needs a reason, notes are limited', () => {
        assert.equal(validateChange('done', ''), '')
        assert.equal(validateChange('pending', undefined), '')
        assert.equal(validateChange('skipped', 'site closed'), '')
        assert.match(validateChange('skipped', '  '), /note is required/)
        assert.match(validateChange('finished', ''), /action must be/)
        assert.match(validateChange('done', 'x'.repeat(501)), /500/)
    })

    test('isStepState', () => {
        assert.equal(isStepState('done'), true)
        assert.equal(isStepState('DONE'), false)
        assert.equal(isStepState(3), false)
    })

    test('workNote reads like an audit entry', () => {
        assert.equal(workNote(2, 5, 'Call site', 'done', 'Ana Ruiz', ''), 'Playbook step 2/5 completed by Ana Ruiz: Call site')
        assert.equal(workNote(3, 5, 'Dispatch', 'skipped', 'Ana Ruiz', 'Guard on site'), 'Playbook step 3/5 skipped by Ana Ruiz: Dispatch\nNote: Guard on site')
        assert.match(workNote(1, 5, 'Check video', 'pending', 'Ana Ruiz', ''), /reopened/)
    })
})
