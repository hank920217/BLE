// Service functions for interacting with the Web Bluetooth API. These
// functions encapsulate the low level operations of requesting a device,
// connecting to it, and writing data to its characteristic. Consumers of
// this module should handle higher level application logic such as
// authentication and error reporting.

import { BLUETOOTH_NAME_PREFIX, SERVICE_UUID, CHARACTERISTIC_UUID } from '../utils/constants.js';

// Request a BLE device using the configured name prefix and optional
// service UUID. The browser will present the user with a chooser dialog.
export async function requestBluetoothDevice() {
  return await navigator.bluetooth.requestDevice({
    filters: [{ namePrefix: BLUETOOTH_NAME_PREFIX }],
    optionalServices: [SERVICE_UUID]
  });
}

// Connect to a requested device and obtain the characteristic used for
// communication. This returns an object containing the device, its
// connected GATT server, and the characteristic. Notifications are not
// started here; the caller should call characteristic.startNotifications()
// and attach its own event listeners.
export async function connectDevice(device) {
  const server = await device.gatt.connect();
  const service = await server.getPrimaryService(SERVICE_UUID);
  const characteristic = await service.getCharacteristic(CHARACTERISTIC_UUID);
  return { device, server, characteristic };
}

// Write a string message to a characteristic. The message is encoded
// using UTF‑8 and written either with or without response depending on
// what's supported by the characteristic.
export async function writeCharacteristic(characteristic, message) {
  const data = new TextEncoder().encode(message);
  if (typeof characteristic.writeValueWithResponse === 'function') {
    await characteristic.writeValueWithResponse(data);
  } else {
    await characteristic.writeValue(data);
  }
}