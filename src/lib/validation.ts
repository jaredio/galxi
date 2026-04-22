/**
 * Input validation and sanitization utilities
 * Prevents XSS and ensures data integrity
 */

export type ValidationResult = {
  valid: boolean;
  value?: string;
  error?: string;
};

/**
 * Sanitizes user input by removing potentially dangerous characters
 * and enforcing max length
 */
export const sanitizeInput = (input: string, maxLength = 500): string => {
  if (typeof input !== 'string') {
    return '';
  }

  return input
    .trim()
    .slice(0, maxLength)
    .replace(/[<>]/g, ''); // Remove potential XSS chars
};

/**
 * Validates a node/group label
 */
export const validateLabel = (label: string): ValidationResult => {
  const sanitized = sanitizeInput(label, 100);

  if (sanitized.length === 0) {
    return {
      valid: false,
      error: 'Label cannot be empty',
    };
  }

  if (sanitized.length > 100) {
    return {
      valid: false,
      error: 'Label is too long (max 100 characters)',
    };
  }

  return {
    valid: true,
    value: sanitized,
  };
};

/**
 * Validates a connection relation field
 */
export const validateRelation = (relation: string): ValidationResult => {
  const sanitized = sanitizeInput(relation, 50);
