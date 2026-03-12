// Proxy hook to access the log context.
import { useContext } from 'react';
import { LogContext } from '../context/LogContext.jsx';

export default function useLogs() {
  return useContext(LogContext);
}