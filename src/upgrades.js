// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	// 2.0.0: options left at their default were saved as text
	(_context, { config, actions }) => {
		const result = { updatedConfig: null, updatedActions: [], updatedFeedbacks: [] }
		if (config && !config.ver) {
			config.ver = 'ip1'
			result.updatedConfig = config
		}
		for (const action of actions) {
			let changed = false
			for (const option of Object.values(action.options)) {
				if (option.isExpression || typeof option.value !== 'string' || !/^\d+$/.test(option.value)) continue
				option.value = Number(option.value)
				changed = true
			}
			if (changed) result.updatedActions.push(action)
		}
		return result
	},
]
