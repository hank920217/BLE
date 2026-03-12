// Helper formatting functions

// Format a Date object into HH:mm:ss string. Useful for log timestamps.
export function formatTime(date) {
  const pad = n => (n < 10 ? '0' + n : n);
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}