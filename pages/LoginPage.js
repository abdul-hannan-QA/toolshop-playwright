// @ts-check

export class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators
    this.emailInput = page.getByTestId('email');
    this.passwordInput = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-submit');
    this.loginError = page.getByTestId('login-error');
    this.emailError = page.getByTestId('email-error');
    this.passwordError = page.getByTestId('password-error');
  }

  /**
   * Open the login page.
   * @returns {Promise<void>}
   */
  async goto() {
    await this.page.goto('/auth/login');
  }

  /**
   * Fill in the login form and submit it.
   * @param {string} email
   * @param {string} password
   * @returns {Promise<void>}
   */
  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submit();
  }

  /**
   * Submit the form as it is.
   * @returns {Promise<void>}
   */
  async submit() {
    await this.loginButton.click();
  }
}
