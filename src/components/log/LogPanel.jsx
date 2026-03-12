import React from 'react';
import { useLogs } from '../../context/LogContext.jsx';
import LogItem from './LogItem.jsx';
import '../../styles/layout.css';

// LogPanel renders the recent operation log and provides a button to
// clear the log. It shows the most recent entries first.
export default function LogPanel() {
  const { logs, clearLogs } = useLogs();
  return (
    <div className="log-panel">
      <div className="log-header">
        <h3>操作紀錄</h3>
        {logs.length > 0 && (
          <button className="btn-link small" onClick={clearLogs}>
            清空
          </button>
        )}
      </div>
      <div className="log-list">
        {logs.length === 0 ? (
          <div className="log-empty">無操作紀錄</div>
        ) : (
          logs.map((entry, idx) => <LogItem key={idx} entry={entry} />)
        )}
      </div>
    </div>
  );
}