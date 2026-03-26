import { Buffer } from "buffer";

const { BleManager } = require("react-native-ble-plx");

const HELP_SERVICE_UUID = "00000000-0000-0000-0000-000000000000";
const HELP_CHAR_UUID    = "00000000-0000-0000-0000-000000000001";

const manager = new BleManager()

const _ble_device_map = new Map()
class BLE_Device {
    constructor(device_id) {
        if (_ble_device_map.has(device_id)) return _ble_device_map.get(device_id)

        this.device_id = device_id
        _ble_device_map.set(device_id,this)

        // also handle event listeners like onDataUpdate, onHelpRequest
    }

    async connect() {
        try {
            this.isConnected = await manager.isDeviceConnected(this.device_id)

            if (this.isConnected && this._init) return true

            const device = await manager.connectToDevice(this.device_id,{timeout: 1000})
            this.device = device

            if (this.helpNotification) {
                this.helpNotification.remove?.();
            }

            await manager.discoverAllServicesAndCharacteristicsForDevice(this.device_id);
            const services = await manager.servicesForDevice(this.device_id);
            const characteristics = await manager.characteristicsForDevice(this.device_id, HELP_SERVICE_UUID);

            this.helpNotification = manager.monitorCharacteristicForDevice(
                this.device_id,
                HELP_SERVICE_UUID,
                HELP_CHAR_UUID,
                (e,c) => this._handle_helpChange(e,c)
            )

            this._init = true
            return true
        } catch (error) {
            this._handle_error(error)
            return false
        }
    }

    async disconnect() {
        if (!this.isConnected) return;

        try {
            if (this.helpNotification) {
                this.helpNotification.remove?.();
                this.helpNotification = null;
            }

            await this.manager.cancelDeviceConnection(this.device_id);
            this.isConnected = false;

            if (this.onConnectionChange) {
                this.onConnectionChange(false);
            }

            this.isConnected = false
            this._init = false
        } catch (err) {
            this._handle_error(err)
        }
    }

    async getHelpRequest() {
        return this.helpRequest
    }

    async readHelpRequest() {
        if (!this.isConnected) {
            await this.connect();
        }
        return this._readHelpState();
    }

    async setHelpRequest(value) {
        if (!this.isConnected) {
            await this.connect();
        }

        try {
            const byte = value ? 1 : 0;
            const base64 = Buffer.from([byte]).toString('base64');

            await manager.writeCharacteristicWithoutResponseForDevice(
                this.device_id,
                HELP_SERVICE_UUID,
                HELP_CHAR_UUID,
                base64
            );
            
            return true
        } catch (error) {
            this._handle_error(err);
            return false
        }
    }

    async _readHelpState() {
        try {
            const char = await manager.readCharacteristicForDevice(
                this.device_id,
                HELP_SERVICE_UUID,
                HELP_CHAR_UUID
            )

            if (char?.value) {
                const bytes = Buffer.from(char.value, 'base64');
                const state = bytes.length > 0 && bytes[0] !== 0;
                
                this.helpRequest = [
                    state,
                    new Date().getTime()
                ]

                console.log("Help Request Updated:", this.helpRequest)

                return [true,this.helpRequest]
            }

            return [false]
        } catch (error) {
            this._handle_error(error);
            return [false]
        }
    }

    _handle_helpChange(error,characteristic) {

    }

    _handle_error(err) {
        console.error(err)
    }
}



async function init() {
    manager.startDeviceScan(null, {allowDuplicates : true}, (error, device) => {
        if (error) {
            console.error("Scan error:", error);
            return;
        }
        if (device && device?.name?.match(/^(.?nested)/) && !_ble_device_map.has(device.id)) {
            const ble_device = new BLE_Device(device.id)
            ble_device.connect().then(() => {
                console.log(`New Device Connected: ${device.id}`)
                ble_device.readHelpRequest().then(([success,helpRequest]) => {
                    if (success) {
                        console.log(`Help Request from ${device.id}:`, helpRequest);
                    }
                })
                console.log(ble_device)
            })
        }
    })
}

function getAllNestedDevice() {
    return Array.from(_ble_device_map.values())
}


export default {
    BleInit : init,
}