const { BleManager } = require("react-native-ble-plx");

const manager = new BleManager()

async function init() {
    const search = setInterval(() => {
        let idSet = new Set()

        manager.startDeviceScan(null, {allowDuplicates : true}, (error, device) => {
            if (idSet.has(device.id)) return

            if (device?.name?.match(/^(.?nested)/)) {
                idSet.add(device.id)
            }
        })

        const connectedNestedDevices = manager.connectedDevices(idSet.values)
        
    }, 1000);    
}


export default {
    BleInit : init
}