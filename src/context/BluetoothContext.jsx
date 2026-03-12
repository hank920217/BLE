import React, { createContext } from 'react';
import useProvideBluetooth from '../hooks/useProvideBluetooth.js';

// The BluetoothContext holds state and actions related to Bluetooth
// devices. Components consuming this context will share a single
// instance of the Bluetooth logic managed by useProvideBluetooth.

export const BluetoothContext = createContext(null);

export function BluetoothProvider({ children }) {
  const bluetooth = useProvideBluetooth();
  return (
    <BluetoothContext.Provider value={bluetooth}>{children}</BluetoothContext.Provider>
  );
}