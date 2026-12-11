/**
 * Helpers for content values from siteContent.js.
 * A value created with tbc('…') is a placeholder awaiting the original website copy.
 */
export function isTbc(value) {
  return Boolean(value && typeof value === 'object' && 'tbc' in value);
}

export function textOf(value) {
  return isTbc(value) ? value.tbc : value ?? '';
}
