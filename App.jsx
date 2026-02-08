import React from "react";
import { View, Button, Platform, DeviceEventEmitter, NativeModules } from "react-native";
import {BleManager} from "react-native-ble-plx";

const manager = new BleManager()

export default function App() {
  async function BLEScan() {

    manager.startDeviceScan(null, null, (error, device) => {
      if (error) {
        // Handle error (scanning will be stopped automatically)
        return
      }
  
      // Check if it is a device you are looking for based on advertisement data
      // or other criteria.
      console.log(device)
        // Stop scanning as it's not necessary if you are scanning for one device.
  
        // Proceed with connection.

    })
   
  }

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Button onPress={BLEScan} title="suppp" />
    </View>
  );
}
