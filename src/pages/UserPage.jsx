import React from 'react';
import PageLayout from '../components/layout/PageLayout.jsx';
import StatusBar from '../components/layout/StatusBar.jsx';
import ConnectButton from '../components/bluetooth/ConnectButton.jsx';
import ControlPanel from '../components/bluetooth/ControlPanel.jsx';
import DeviceList from '../components/bluetooth/DeviceList.jsx';
import LogPanel from '../components/log/LogPanel.jsx';
import '../styles/user.css';

// UserPage renders the user interface for controlling ESP32 devices. It
// includes connection controls, messaging controls, device list and log.
export default function UserPage() {
  return (
    <PageLayout>
      <div className="page-section">
        <h2 className="mode-title">使用者模式</h2>
        <StatusBar />
        <ConnectButton label="連接藍牙裝置" />
        <ControlPanel />
        <DeviceList />
        <LogPanel />
      </div>
    </PageLayout>
  );
}