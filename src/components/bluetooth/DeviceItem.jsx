import React from 'react';

// DeviceItem represents a single device row in the device list. It
// receives its device properties and callbacks from the parent.
export default function DeviceItem({ device, isSelected, onToggle }) {
  return (
    <tr>
      <td>
        <input type="checkbox" checked={isSelected} onChange={onToggle} />
      </td>
      <td>{device.name || device.id}</td>
      <td>{device.connected ? '已連線' : '未連線'}</td>
      <td>{device.authenticated ? '已驗證' : '未驗證'}</td>
      <td>{device.role}</td>
      <td>
        {device.lastResponseTime
          ? device.lastResponseTime.toLocaleTimeString('zh-TW', { hour12: false })
          : '-'}
      </td>
    </tr>
  );
}