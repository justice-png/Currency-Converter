/**
 * MODEL LAYER
 * -----------
 * Plain data definitions and helpers. No UI logic, no API calls here —
 * this file only describes the *shape* of the data the app works with.
 */

/**
 * @typedef {Object} Currency
 * @property {string} code   - ISO currency code, e.g. "USD"
 * @property {string} name   - Human readable name, e.g. "US Dollar"
 * @property {string} symbol - Display symbol, e.g. "$"
 * @property {string} flag   - Emoji flag for quick visual identification
 */

/**
 * @typedef {Object} ConversionResult
 * @property {string} from
 * @property {string} to
 * @property {number} amount
 * @property {number} rate
 * @property {number} convertedAmount
 * @property {string} date - the rate date returned by the API (YYYY-MM-DD)
 */

/**
 * Builds a ConversionResult object. Centralizing this keeps the
 * calculation (amount * rate) in exactly one place in the codebase.
 * @param {string} from
 * @param {string} to
 * @param {number} amount
 * @param {number} rate
 * @param {string} date
 * @returns {ConversionResult}
 */
export function createConversionResult(from, to, amount, rate, date) {
  const numericAmount = Number(amount) || 0;
  const numericRate = Number(rate) || 0;
  return {
    from,
    to,
    amount: numericAmount,
    rate: numericRate,
    convertedAmount: numericAmount * numericRate,
    date,
  };
}
