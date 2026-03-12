import React from 'react';
import PageLayout from '../components/layout/PageLayout.jsx';
import StatusBar from '../components/layout/StatusBar.jsx';
import ConnectButton from '../components/bluetooth/ConnectButton.jsx';
import ControlPanel from '../components/bluetooth/ControlPanel.jsx';
import DeviceList from '../components/bluetooth/DeviceList.jsx';
import LogPanel from '../components/log/LogPanel.jsx';
import '../styles/user.css';
import '../styles/admin.css';

// AdminPage provides the administrative interface. It shares most of the
// UI with the user page but displays an admin note and a placeholder
// section for future admin-specific features. Because admin users
// bypass device authentication, the StatusBar and control components
// will reflect that all devices are immediately ready for operation.
export default function AdminPage() {
  return (
    <PageLayout>
      <div className="page-section admin-page">
        <h2 className="mode-title">管理者模式</h2>
        <div className="admin-note">您已登入管理者，無需驗證即可控制裝置。</div>
        <StatusBar />
        <ConnectButton label="連接藍牙裝置" />
        <ControlPanel />
        <DeviceList />
        <LogPanel />
        <div className="admin-placeholder">
          <h3>管理功能（預留）</h3>
          <p>
            未來版本將在此提供廣播訊息、強制重新驗證、顯示裝置狀態及個別裝置控制等功能。
          </p>
        </div>
      </div>
    </PageLayout>
  );
}