import React from 'react';
import useBluetooth from '../../hooks/useBluetooth.js';
import DeviceItem from './DeviceItem.jsx';
import '../../styles/layout.css';

// DeviceList displays connected devices with their current status and
// allows the user to select which devices to control. When no devices
// are selected, all devices will receive commands by default.
export default function DeviceList() {
  const { devices, selectedIds, toggleDeviceSelected } = useBluetooth();
  if (devices.length === 0) {
    return <div className="device-list">已連線裝置：0 台</div>;
  }
  return (
    <div className="device-list">
      <div className="device-list-header">已連線裝置：{devices.length} 台</div>
      <table className="device-table">
        <thead>
          <tr>
            <th></th>
            <th>名稱</th>
            <th>連線</th>
            <th>驗證</th>
            <th>角色</th>
            <th>最後回應</th>
          </tr>
        </thead>
        <tbody>
          {devices.map(dev => (
            <DeviceItem
              key={dev.id}
              device={dev}
              isSelected={selectedIds.length === 0 || selectedIds.includes(dev.id)}
              onToggle={() => toggleDeviceSelected(dev.id)}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}