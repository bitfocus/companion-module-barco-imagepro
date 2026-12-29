import assert from 'node:assert/strict'
import { test } from 'node:test'
import { UpgradeScripts } from '../src/upgrades.js'

const value = (v) => ({ isExpression: false, value: v })

test('options saved as text become numbers', () => {
	const actions = [
		{ actionId: 'pattern', options: { pat: value(3), scrolId: value('0') } },
		{ actionId: 'inpSel', options: { inpId: value(2) } },
	]
	const result = UpgradeScripts[0]({ currentConfig: {} }, { config: { host: '10.0.0.1' }, actions, feedbacks: [] })
	assert.equal(result.updatedConfig.ver, 'ip1')
	assert.deepEqual(result.updatedActions, [{ actionId: 'pattern', options: { pat: value(3), scrolId: value(0) } }])
})
