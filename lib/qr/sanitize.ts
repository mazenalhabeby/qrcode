/**
 * Sanitizes and validates the QR payload
 */
export function sanitizePayload(payload: string): string {
  const trimmed = payload.trim();

  if (!trimmed) {
    return '';
  }

  // Check if it looks like a URL without protocol
  if (isLikelyUrl(trimmed) && !hasProtocol(trimmed)) {
    return `https://${trimmed}`;
  }

  return trimmed;
}

/**
 * Check if the string looks like a URL
 */
function isLikelyUrl(str: string): boolean {
  // Check for common URL patterns
  const urlPattern = /^[\w-]+(\.[\w-]+)+/;
  return urlPattern.test(str);
}

/**
 * Check if the string already has a protocol
 */
function hasProtocol(str: string): boolean {
  return /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(str);
}

/**
 * Validates that the payload is suitable for a QR code
 */
export function validatePayload(payload: string): { valid: boolean; error?: string } {
  if (!payload || !payload.trim()) {
    return { valid: false, error: 'Payload cannot be empty' };
  }

  // Check length (QR codes have capacity limits)
  if (payload.length > 2953) {
    return { valid: false, error: 'Payload too long for QR code (max 2953 characters)' };
  }

  return { valid: true };
}

/**
 * Check if the URL is valid
 */
export function isValidUrl(str: string): boolean {
  try {
    new URL(str);
    return true;
  } catch {
    return false;
  }
}
