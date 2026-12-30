// @ts-check
import { AddressForm } from '../components/AddressForm.js';

export class RegisterPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.addressForm = new AddressForm(page);

    // Locators
    this.firstNameInput = page.getByTestId('first-name');
    this.lastNameInput = page.getByTestId('last-name');
    this.dateOfBirthInput = page.getByTestId('dob');
    this.phoneInput = page.getByTestId('phone');
    this.emailInput = page.getByTestId('email');
    this.passwordInput = page.getByTestId('password');
    this.registerButton = page.getByTestId('register-submit');
    this.registerError = page.getByTestId('register-error');
    this.firstNameError = page.getByTestId('first-name-error');
    this.emailError = page.getByTestId('email-error');
    this.passwordError = page.getByTestId('password-error');
  }

  /**
   * Open the registration page.
   * @returns {Promise<void>}
   */
  async goto() {
    await this.page.goto('/auth/register');
  }

  /**
   * Fill in the registration form and submit it.
   * @param {import('../test-data/users.js').NewUser} user
   * @param {import('../test-data/addresses.js').Address} address
   * @returns {Promise<void>}
   */
  async register(user, address) {
    await this.firstNameInput.fill(user.firstName);
    await this.lastNameInput.fill(user.lastName);
    await this.dateOfBirthInput.fill(user.dateOfBirth);
    await this.addressForm.fill(address);
    await this.phoneInput.fill(user.phone);
    await this.emailInput.fill(user.email);
    await this.passwordInput.fill(user.password);
    await this.submit();
  }

  /**
   * Submit the form as it is.
   * @returns {Promise<void>}
   */
  async submit() {
    await this.registerButton.click();
  }
}
