import { InstanceStatus, TCPHelper } from '@companion-module/base'

const PORT = 10001
const LINE_ENDINGS = { ip1: '\r', ip2: '\n' }

export class ImagePro {
	#tcp
	#events
	#lineEnding

	/**
	 * @param {{ host: string, model: 'ip1' | 'ip2' }} options
	 * @param {{ onStatus: Function, onLog: Function }} events
	 */
	constructor({ host, model }, events) {
		this.#events = events
		this.#lineEnding = LINE_ENDINGS[model]
		if (!host) {
			events.onStatus(InstanceStatus.BadConfig, 'Enter the address of the ImagePRO')
			return
		}
		events.onStatus(InstanceStatus.Connecting)
		this.#tcp = new TCPHelper(host, PORT)
		this.#tcp.on('status_change', (status, message) => events.onStatus(status, message))
		this.#tcp.on('error', (err) => events.onStatus(InstanceStatus.ConnectionFailure, err.message))
		this.#tcp.on('data', (data) => events.onLog('debug', `Received: ${data.toString().trim()}`))
	}

	destroy() {
		this.#tcp?.destroy()
	}

	setFreeze(on) {
		this.#send(`FREEZ ${on}`)
	}

	setTestPattern(pattern, scrolling) {
		const rasterBox = 0
		this.#send(`OTPM ${pattern} ${rasterBox} ${scrolling}`)
	}

	selectInput(input) {
		this.#send(`RTE ${input}`)
	}

	#send(command) {
		if (!this.#tcp?.isConnected) {
			this.#events.onLog('warn', `Not connected, so this was not sent: ${command}`)
			return
		}
		this.#tcp
			.sendAsync(command + this.#lineEnding)
			.catch((err) => this.#events.onLog('warn', `Command failed: ${err.message}`))
	}
}
