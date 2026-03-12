import { useState, useCallback } from 'react';
import {
  requestBluetoothDevice,
  connectDevice,
  writeCharacteristic
} from '../services/bluetoothService.js';
import { formatTextMessage, formatFlashCommand } from '../services/messageService.js';
import { AUTH_TIMEOUT_MS } from '../utils/constants.js';
import { useModal } from '../context/ModalContext.jsx';
import { useAdminAuth } from '../context/AdminAuthContext.jsx';
import { useLogs } from '../context/LogContext.jsx';

// This hook contains the internal Bluetooth logic. It manages state for
// connected devices, authentication, selection and sending messages/commands.
// It is not exported directly to consumers. Instead, BluetoothProvider
// wraps this hook and exposes its returned values via context so that
// components can share a single instance of state.
export default function useProvideBluetooth() {
  const { showInputModal, showAlertModal } = useModal();
  const { isAdmin } = useAdminAuth();
  const { addLog } = useLogs();

  const [devices, setDevices] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);

  // Determine whether all devices are authenticated or if admin
  const allAuthenticated =
    isAdmin || (devices.length > 0 && devices.every(d => d.authenticated));

  // Helper to get display name of device
  const deviceLabel = d => d.name || d.id;

  // Remove a device from state when it disconnects or is manually removed
  const removeDevice = useCallback(
    deviceId => {
      setDevices(prev => prev.filter(d => d.id !== deviceId));
      setSelectedIds(prev => prev.filter(id => id !== deviceId));
    },
    []
  );

  // Toggle device selection for individual control. When no devices are
  // selected the UI treats it as all devices being selected.
  const toggleDeviceSelected = deviceId => {
    setSelectedIds(prev => {
      if (prev.includes(deviceId)) {
        return prev.filter(id => id !== deviceId);
      }
      return [...prev, deviceId];
    });
  };

  // Handle incoming notification values. This callback updates the
  // authentication state of the device and logs the event. If the
  // authentication failed, the user will be prompted to re-enter the
  // code.
  const handleNotifyValue = (deviceId, value) => {
    const text = new TextDecoder().decode(value);
    setDevices(prev => {
      return prev.map(d => {
        if (d.id !== deviceId) return d;
        const updated = { ...d };
        updated.lastResponseTime = new Date();
        if (text === 'AUTH_OK') {
          updated.authenticated = true;
          updated.lastAuthStatus = 'ok';
          addLog('驗證成功', deviceLabel(updated));
          return updated;
        }
        if (text === 'AUTH_FAIL') {
          updated.authenticated = false;
          updated.lastAuthStatus = 'fail';
          addLog('驗證失敗', deviceLabel(updated));
          // Prompt user to re-enter code
          showAlertModal({
            title: '驗證失敗',
            message: `裝置 ${deviceLabel(updated)} 驗證失敗，請重新輸入驗證碼。`,
            onConfirm: () => {
              showInputModal({
                title: '輸入驗證碼',
                message: `請輸入裝置驗證碼以完成驗證`,
                placeholder: '驗證碼',
                onConfirm: code => {
                  authenticateDevices(code);
                }
              });
            }
          });
          return updated;
        }
        if (text === 'AUTH_REQUIRED') {
          updated.authenticated = false;
          updated.lastAuthStatus = 'required';
          addLog('需要驗證', deviceLabel(updated));
          return updated;
        }
        // For any other notification, just log it
        addLog(`通知: ${text}`, deviceLabel(updated));
        return updated;
      });
    });
  };

  // Authenticate devices with the provided code. This sends an AUTH
  // command to all connected devices. After AUTH_TIMEOUT_MS it will mark
  // any devices that have not responded as timed out.
  const authenticateDevices = async code => {
    if (!code) {
      showAlertModal({ title: '錯誤', message: '請輸入驗證碼。' });
      return;
    }
    // Mark all devices as pending
    setDevices(prev => prev.map(d => ({ ...d, lastAuthStatus: 'pending' })));
    const message = `AUTH:${code}`;
    // Send to all devices; ignore errors here, they will be counted when writing
    for (const dev of devices) {
      try {
        await writeCharacteristic(dev.characteristic, message);
      } catch (err) {
        // Write errors are handled separately in send functions
        console.error(err);
      }
    }
    // Set a timeout to mark devices as timed out
    setTimeout(() => {
      setDevices(prev =>
        prev.map(d => {
          if (d.lastAuthStatus === 'pending') {
            addLog('驗證逾時', deviceLabel(d));
            return { ...d, authenticated: false, lastAuthStatus: 'timeout' };
          }
          return d;
        })
      );
    }, AUTH_TIMEOUT_MS);
  };

  // Connect to a new Bluetooth device. Handles the connection flow,
  // attaching notification and disconnect handlers, updating state and
  // prompting for authentication when necessary.
  const connect = async () => {
    try {
      // Ask user to select a device
      const device = await requestBluetoothDevice();
      // Avoid connecting the same device twice
      if (devices.some(d => d.id === device.id)) {
        showAlertModal({
          title: '提示',
          message: `裝置 ${device.name || device.id} 已經連線過了`
        });
        return;
      }
      const { device: bleDevice, server, characteristic } = await connectDevice(device);

      // Start notifications and attach handler
      await characteristic.startNotifications();
      const notifyHandler = event => {
        handleNotifyValue(bleDevice.id, event.target.value);
      };
      characteristic.addEventListener('characteristicvaluechanged', notifyHandler);

      // Handle device disconnection
      const disconnectHandler = () => {
        addLog('斷線', device.name || device.id);
        removeDevice(bleDevice.id);
      };
      bleDevice.addEventListener('gattserverdisconnected', disconnectHandler);

      // Compose device object
      const newDevice = {
        id: bleDevice.id,
        name: bleDevice.name,
        device: bleDevice,
        server,
        characteristic,
        connected: true,
        authenticated: isAdmin, // admin bypasses auth
        role: isAdmin ? 'admin' : 'user',
        selected: true,
        lastResponseTime: null,
        lastAuthStatus: null
      };

      setDevices(prev => [...prev, newDevice]);
      setSelectedIds(prev => [...prev, bleDevice.id]);
      addLog('連線', device.name || device.id);

      // If not admin, prompt for authentication
      if (!isAdmin) {
        showInputModal({
          title: '輸入驗證碼',
          message: `請輸入裝置驗證碼以完成驗證`,
          placeholder: '驗證碼',
          onConfirm: code => {
            authenticateDevices(code);
          }
        });
      }
    } catch (err) {
      console.error(err);
      if (err && (err.name === 'NotFoundError' || /cancelled/i.test(err.message))) {
        // User cancelled device chooser
        addLog('已取消裝置選擇');
      } else {
        showAlertModal({ title: '連線失敗', message: err.message || '無法連線裝置' });
      }
    }
  };

  // Send a plain text message to selected devices. If no devices are
  // explicitly selected then all devices are targeted. Returns counts of
  // successes and failures for UI display.
  const sendMessage = async text => {
    const trimmed = text.trim();
    if (!trimmed) {
      showAlertModal({ title: '錯誤', message: '請輸入要傳送的訊息。' });
      return;
    }
    if (!allAuthenticated) {
      showAlertModal({ title: '尚未驗證', message: '請先完成所有裝置驗證。' });
      return;
    }
    const message = formatTextMessage(trimmed);
    const targets =
      selectedIds.length > 0 ? devices.filter(d => selectedIds.includes(d.id)) : devices;
    let success = 0;
    let failure = 0;
    for (const dev of targets) {
      try {
        await writeCharacteristic(dev.characteristic, message);
        success++;
      } catch (err) {
        console.error(err);
        failure++;
      }
    }
    addLog(`發送 ${message}`, success === 0 && failure === 0 ? '-' : `${success}成, ${failure}敗`);
    if (failure > 0) {
      showAlertModal({
        title: '部分失敗',
        message: `成功 ${success} 台，失敗 ${failure} 台`
      });
    } else {
      showAlertModal({
        title: '發送成功',
        message: `已發送訊息到 ${success} 台裝置`
      });
    }
  };

  // Send a flash command to selected devices. Accepts a number from 1-3
  // representing how many times to flash. Uses the message service to
  // construct the command.
  const sendCommand = async times => {
    if (!allAuthenticated) {
      showAlertModal({ title: '尚未驗證', message: '請先完成所有裝置驗證。' });
      return;
    }
    const message = formatFlashCommand(times);
    const targets =
      selectedIds.length > 0 ? devices.filter(d => selectedIds.includes(d.id)) : devices;
    let success = 0;
    let failure = 0;
    for (const dev of targets) {
      try {
        await writeCharacteristic(dev.characteristic, message);
        success++;
      } catch (err) {
        console.error(err);
        failure++;
      }
    }
    addLog(`發送 ${message}`, success === 0 && failure === 0 ? '-' : `${success}成, ${failure}敗`);
    if (failure > 0) {
      showAlertModal({ title: '部分失敗', message: `成功 ${success} 台，失敗 ${failure} 台` });
    } else {
      showAlertModal({ title: '發送成功', message: `已發送控制指令到 ${success} 台裝置` });
    }
  };

  return {
    devices,
    selectedIds,
    allAuthenticated,
    connect,
    removeDevice,
    authenticateDevices,
    sendMessage,
    sendCommand,
    toggleDeviceSelected
  };
}