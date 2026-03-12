import React from 'react';
import { formatTime } from '../../utils/formatters.js';

// LogItem displays a single entry from the operation log.
export default function LogItem({ entry }) {
  return (
    <div className="log-item">
      <span className="log-time">{formatTime(entry.timestamp)}</span>{' '}
      <span className="log-event">{entry.event}</span>{' '}
      <span className="log-device">{entry.device}</span>
    </div>
  );
}