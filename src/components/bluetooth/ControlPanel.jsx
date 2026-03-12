import React, { useState } from 'react';
import useBluetooth from '../../hooks/useBluetooth.js';
import '../../styles/layout.css';

// ControlPanel contains the message input and preset command buttons. The
// buttons are disabled until at least one device is connected and all
// selected devices are authenticated (or admin bypasses authentication).
export default function ControlPanel() {
  const [message, setMessage] = useState('');
  const { devices, allAuthenticated, sendMessage, sendCommand } = useBluetooth();

  const canSend = devices.length > 0 && allAuthenticated;

  const handleSendMessage = () => {
    sendMessage(message);
    setMessage('');
  };

  return (
    <div className="control-panel">
      <input
        type="text"
        value={message}
        onChange={e => setMessage(e.target.value)}
        placeholder="輸入要傳送的文字..."
        className="control-input"
      />
      <button className="btn-primary" disabled={!canSend} onClick={handleSendMessage}>
        發送訊息
      </button>
      <div className="preset-group">
        {[1, 2, 3].map(n => (
          <button
            key={n}
            className="btn-preset"
            disabled={!canSend}
            onClick={() => sendCommand(n)}
          >
            閃{n === 1 ? '一下' : n === 2 ? '兩下' : '三下'}
          </button>
        ))}
      </div>
    </div>
  );
}