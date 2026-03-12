// Hook to expose the Bluetooth context. Components should use this
// function to access the shared Bluetooth state and actions. The
// underlying logic is provided by useProvideBluetooth and exposed
// through the BluetoothContext.

import { useContext } from 'react';
import { BluetoothContext } from '../context/BluetoothContext.jsx';

export default function useBluetooth() {
  return useContext(BluetoothContext);
}