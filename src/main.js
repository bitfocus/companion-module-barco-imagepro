import { InstanceBase } from '@companion-module/base'
import { getActions } from './actions.js'
import { getConfigFields } from './config.js'
import { ImagePro } from './imagePro.js'
import { UpgradeScripts } from './upgrades.js'

export { UpgradeScripts }

export default class ImageProInstance extends InstanceBase {
	/** @type {ImagePro | undefined} */
	device

	async init(config) {
		await this.configUpdated(config)
	}

	async configUpdated(config) {
		await this.destroy()
		const model = config.ver === 'ip2' ? 'ip2' : 'ip1'
		this.setActionDefinitions(getActions(this, model))
		this.device = new ImagePro(
			{ host: config.host, model },
			{
				onStatus: (status, message) => this.updateStatus(status, message),
				onLog: (level, message) => this.log(level, message),
			},
		)
	}

	async destroy() {
		this.device?.destroy()
		this.device = undefined
	}

	getConfigFields() {
		return getConfigFields()
	}
}
