// Application constants used throughout the project.

export const BLUETOOTH_NAME_PREFIX = 'maho';
export const SERVICE_UUID = '000000ff-0000-1000-8000-00805f9b34fb';
export const CHARACTERISTIC_UUID = '0000ff01-0000-1000-8000-00805f9b34fb';

// Amount of time (in milliseconds) to wait for an authentication response
// before considering it a timeout. If no device responds within this
// window, the authentication is considered failed for that attempt.
export const AUTH_TIMEOUT_MS = 5000;