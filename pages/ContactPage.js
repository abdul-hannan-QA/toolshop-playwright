// @ts-check

export class ContactPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators
    this.firstNameInput = page.getByTestId('first-name');
    this.lastNameInput = page.getByTestId('last-name');
    this.emailInput = page.getByTestId('email');
    this.subjectSelect = page.getByTestId('subject');
    this.messageInput = page.getByTestId('message');
    this.sendButton = page.getByTestId('contact-submit');
    this.messageError = page.getByTestId('message-error');
    // Error messages are alerts too, so find this one by its text.
    this.successMessage = page.getByText('Thanks for your message!');
  }

  /**
   * Open the contact page.
   * @returns {Promise<void>}
   */
  async goto() {
    await this.page.goto('/contact');
  }

  /**
   * Fill in the contact form and send it.
   * @param {import('../test-data/messages.js').ContactMessage} message
   * @returns {Promise<void>}
   */
  async sendMessage(message) {
    await this.firstNameInput.fill(message.firstName);
    await this.lastNameInput.fill(message.lastName);
    await this.emailInput.fill(message.email);
    await this.subjectSelect.selectOption({ label: message.subject });
    await this.messageInput.fill(message.text);
    await this.sendButton.click();
  }
}
