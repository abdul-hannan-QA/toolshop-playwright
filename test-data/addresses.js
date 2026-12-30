// @ts-check

/**
 * @typedef {object} Address
 * @property {string} country Visible option text in the country list
 * @property {string} postalCode
 * @property {string} houseNumber
 */

/**
 * Address for orders on the practice site, which adds street, city and state.
 * @type {Address}
 */
export const billingAddress = {
  country: 'Austria',
  postalCode: '1010',
  houseNumber: '98',
};
