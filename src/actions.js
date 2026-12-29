import { getInputChoices, getPatternChoices } from './choices.js'

const onOff = (id, label) => ({
	type: 'dropdown',
	id,
	label,
	default: 0,
	choices: [
		{ id: 0, label: 'Off' },
		{ id: 1, label: 'On' },
	],
})

export function getActions(instance, model) {
	return {
		freeze: {
			name: 'Freeze Output',
			options: [onOff('frzId', 'Freeze')],
			callback: ({ options }) => instance.device?.setFreeze(options.frzId),
		},
		pattern: {
			name: 'Test Pattern',
			options: [
				{ type: 'dropdown', id: 'pat', label: 'Pattern', default: 0, choices: getPatternChoices(model) },
				onOff('scrolId', 'Scrolling'),
			],
			callback: ({ options }) => instance.device?.setTestPattern(options.pat, options.scrolId),
		},
		inpSel: {
			name: 'Input Select',
			options: [{ type: 'dropdown', id: 'inpId', label: 'Input', default: 1, choices: getInputChoices(model) }],
			callback: ({ options }) => instance.device?.selectInput(options.inpId),
		},
	}
}
