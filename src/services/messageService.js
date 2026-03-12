// Functions to format messages sent over the Bluetooth characteristic.

// Format a plain text message. ESP32 expects messages prefaced with
// `MSG:` according to the specification.
export function formatTextMessage(text) {
  return `MSG:${text}`;
}

// Format a flash command. Accepts a number representing how many times
// the light should flash and returns a properly formatted command.
export function formatFlashCommand(times) {
  return `CMD:FLASH:${times}`;
}