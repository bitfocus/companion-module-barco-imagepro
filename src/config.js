export function getConfigFields() {
	return [
		{
			type: 'textinput',
			id: 'host',
			label: 'Address of the ImagePRO',
			width: 6,
			default: '',
			minLength: 1,
		},
		{
			type: 'dropdown',
			id: 'ver',
			label: 'Model',
			width: 6,
			default: 'ip1',
			choices: [
				{ id: 'ip1', label: 'ImagePro 1/HD' },
				{ id: 'ip2', label: 'ImagePro II' },
			],
		},
	]
}
