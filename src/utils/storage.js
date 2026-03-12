// Helper functions for working with Web Storage APIs.

export function setSessionJson(key, value) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error('Failed to store data in sessionStorage:', err);
  }
}

export function getSessionJson(key, defaultValue = null) {
  try {
    const item = sessionStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (err) {
    console.error('Failed to parse data from sessionStorage:', err);
    return defaultValue;
  }
}