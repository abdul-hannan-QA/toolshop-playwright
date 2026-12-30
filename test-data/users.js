// @ts-check

/**
 * @typedef {object} User
 * @property {string} email
 * @property {string} password
 */

/**
 * @typedef {object} Guest
 * @property {string} email
 * @property {string} firstName
 * @property {string} lastName
 */

/**
 * @typedef {object} NewUser
 * @property {string} firstName
 * @property {string} lastName
 * @property {string} dateOfBirth YYYY-MM-DD
 * @property {string} phone
 * @property {string} email
 * @property {string} password
 */

/**
 * Public demo account of the practice site.
 * @type {User}
 */
export const customer = {
  email: 'customer@practicesoftwaretesting.com',
  password: 'welcome01',
};

/**
 * Not a real account, so the shared demo account never gets locked.
 * @type {User}
 */
export const unknownUser = {
  email: 'unknown-user@example.com',
  password: 'wrong-password',
};

/**
 * The email has no at sign, so the form refuses it before anything is sent.
 * @type {User}
 */
export const invalidEmailUser = {
  email: 'not-an-email',
  password: 'wrong-password',
};

/**
 * Made-up person for checkout without an account.
 * @type {Guest}
 */
export const guest = {
  email: 'guest@example.com',
  firstName: 'Test',
  lastName: 'Guest',
};

/**
 * Made-up person for the registration form. No such account exists.
 * @type {NewUser}
 */
export const newUser = {
  firstName: 'Test',
  lastName: 'User',
  dateOfBirth: '1990-01-31',
  phone: '0123456789',
  email: 'new-user@example.com',
  password: 'Zx9!kTr#27Lm',
};
