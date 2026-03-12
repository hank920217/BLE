import React from 'react';
import useBluetooth from '../../hooks/useBluetooth.js';
import '../../styles/layout.css';

// StatusBar provides a concise summary of the current connection and
// authentication state. It's displayed below the header on each page.
export default function StatusBar() {
  const { devices, allAuthenticated } = useBluetooth();
  let status = '';
  if (devices.length === 0) {
    status = '尚未連線';
  } else if (!allAuthenticated) {
    status = '尚未驗證';
  } else {
    status = '已連線且可操作';
  }
  return <div className="status-bar">狀態: {status}</div>;
}