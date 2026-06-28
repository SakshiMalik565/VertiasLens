export interface ValidationResult {
  isValid: boolean;
  normalizedInput: string;
  isTicker: boolean;
  error?: string;
}

/**
 * Validates and normalizes user input.
 * Determines if the input is a ticker symbol or a general company name.
 */
export function validateInput(input: string): ValidationResult {
  if (!input || typeof input !== 'string') {
    return {
      isValid: false,
      normalizedInput: '',
      isTicker: false,
      error: 'Company name or ticker symbol is required.',
    };
  }

  const cleanInput = input.trim();
  if (cleanInput.length === 0) {
    return {
      isValid: false,
      normalizedInput: '',
      isTicker: false,
      error: 'Input cannot be blank.',
    };
  }

  if (cleanInput.length > 60) {
    return {
      isValid: false,
      normalizedInput: cleanInput.slice(0, 60),
      isTicker: false,
      error: 'Input is too long (maximum 60 characters).',
    };
  }

  // Detect if input is likely a ticker symbol:
  // e.g., "AAPL", "TSLA", "BRK.B", "7203.T" (Tokyo), "0700.HK" (Hong Kong)
  // Typically uppercase alphanumeric characters, dots, or dashes, under 10 chars.
  const tickerPattern = /^[A-Za-z0-9\.\-]{1,10}$/;
  const isTicker = tickerPattern.test(cleanInput);

  return {
    isValid: true,
    normalizedInput: cleanInput,
    isTicker,
  };
}
