const PATTERNS = {
	ip1: [
		'Off',
		'H-Ramp',
		'V-Ramp',
		'100% Bars',
		'75% Bars',
		'16x16 Grid',
		'32x32 Grid',
		'Burst',
		'50% Grey',
		'Grey steps 1',
		'Grey steps 2',
	],
	ip2: [
		'Off',
		'H-Ramp',
		'V-Ramp',
		'100% Bars',
		'16x16 Grid',
		'32x32 Grid',
		'Burst',
		'75% Bars',
		'50% Grey',
		'Grey steps 1',
		'Grey steps 2',
		'White',
		'Black',
		'SMPTE',
	],
}

const INPUTS = {
	ip1: ['DVI', 'VGA', 'Component', 'SDI', 'Black/logo'],
	ip2: ['DVI', 'Analog', 'HDMI', 'DisplayPort', 'SDI 1', 'SDI 2', 'Logo', 'Black'],
}

export const getPatternChoices = (model) => PATTERNS[model].map((label, id) => ({ id, label }))
export const getInputChoices = (model) => INPUTS[model].map((label, i) => ({ id: i + 1, label }))
