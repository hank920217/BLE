import React from 'react';
import useBluetooth from '../../hooks/useBluetooth.js';

// ConnectButton triggers the Bluetooth device chooser and initiates
// connections. It leverages the useBluetooth hook to call the connect
// function. If an error occurs it will be handled by the hook.
export default function ConnectButton({ label = '連接藍牙裝置' }) {
  const { connect } = useBluetooth();
  const handleClick = () => {
    connect();
  };
  return (
    <button className="btn-primary" onClick={handleClick}>
      {label}
    </button>
  );
}