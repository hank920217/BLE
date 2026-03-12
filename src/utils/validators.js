// Validation helpers used across the app

export function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}