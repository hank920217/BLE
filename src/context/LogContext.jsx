import React, { createContext, useContext, useState } from 'react';
import { formatTime } from '../utils/formatters.js';

// LogContext stores a list of log entries and exposes functions to add
// new logs and clear them. Each log entry contains a timestamp, an
// event description and an optional device name or ID.

const LogContext = createContext(null);

export function LogProvider({ children }) {
  const [logs, setLogs] = useState([]);

  // Maximum number of logs to keep. When exceeded the oldest entries are
  // removed. This prevents unbounded memory growth.
  const MAX_LOGS = 100;

  const addLog = (event, device) => {
    setLogs(prev => {
      const entry = {
        timestamp: new Date(),
        event,
        device: device || '-'
      };
      const updated = [entry, ...prev];
      if (updated.length > MAX_LOGS) {
        updated.pop();
      }
      return updated;
    });
  };

  const clearLogs = () => {
    setLogs([]);
  };

  return (
    <LogContext.Provider value={{ logs, addLog, clearLogs }}>
      {children}
    </LogContext.Provider>
  );
}

export const useLogs = () => useContext(LogContext);