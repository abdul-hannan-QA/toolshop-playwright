// @ts-check

/**
 * @typedef {object} ContactMessage
 * @property {string} firstName
 * @property {string} lastName
 * @property {string} email
 * @property {string} subject Visible option text in the subject list
 * @property {string} text The site needs at least 50 characters
 */

/** @type {ContactMessage} */
export const contactMessage = {
  firstName: 'Test',
  lastName: 'User',
  email: 'test-user@example.com',
  subject: 'Webmaster',
  text: 'Automated test message from a practice project. Please ignore it.',
};
