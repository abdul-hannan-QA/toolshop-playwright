// @ts-check

/**
 * Format a number the way the site shows a price, e.g. 28.3 becomes '$28.30'.
 * @param {number} amount
 * @returns {string}
 */
export function formatPrice(amount) {
  return `$${amount.toFixed(2)}`;
}
