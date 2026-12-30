// @ts-check
import { AddressForm } from '../components/AddressForm.js';

/** Checkout steps after the cart: sign in, billing address and payment. */
export class CheckoutPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.addressForm = new AddressForm(page);

    // Cart and sign-in steps
    this.proceedFromCartButton = page.getByTestId('proceed-1');
    this.proceedAsCustomerButton = page.getByTestId('proceed-2');
    this.guestTab = page.getByRole('tab', { name: 'Continue as Guest' });
    this.guestEmailInput = page.getByTestId('guest-email');
    this.guestFirstNameInput = page.getByTestId('guest-first-name');
    this.guestLastNameInput = page.getByTestId('guest-last-name');
    this.guestSubmitButton = page.getByTestId('guest-submit');
    this.proceedAsGuestButton = page.getByTestId('proceed-2-guest');

    // Billing address step
    this.proceedToPaymentButton = page.getByTestId('proceed-3');

    // Payment step
    this.paymentMethodSelect = page.getByTestId('payment-method');
    this.confirmButton = page.getByTestId('finish');
    this.paymentSuccess = page.getByTestId('payment-success-message');
    this.orderConfirmation = page.getByText('Thanks for your order!');
  }

  /**
   * Go from the cart to the sign-in step.
   * @returns {Promise<void>}
   */
  async proceedFromCart() {
    await this.proceedFromCartButton.click();
  }

  /**
   * Go to the address step as a logged-in customer.
   * The site then fills the address form from the profile, so wait until the
   * street is filled in before typing. Anything typed earlier is overwritten.
   * @returns {Promise<void>}
   */
  async continueAsCustomer() {
    await this.proceedAsCustomerButton.click();
  }

  /**
   * Go to the address step without an account.
   * @param {import('../test-data/users.js').Guest} guest
   * @returns {Promise<void>}
   */
  async continueAsGuest(guest) {
    await this.guestTab.click();
    await this.guestEmailInput.fill(guest.email);
    await this.guestFirstNameInput.fill(guest.firstName);
    await this.guestLastNameInput.fill(guest.lastName);
    await this.guestSubmitButton.click();
    await this.proceedAsGuestButton.click();
  }

  /**
   * Fill in the billing address.
   * @param {import('../test-data/addresses.js').Address} address
   * @returns {Promise<void>}
   */
  async fillAddress(address) {
    await this.addressForm.fill(address);
  }

  /**
   * Go from the address step to the payment step.
   * @returns {Promise<void>}
   */
  async proceedToPayment() {
    await this.proceedToPaymentButton.click();
  }

  /**
   * Choose a payment method and pay.
   * @param {string} method Visible option text, e.g. 'Cash on Delivery'
   * @returns {Promise<void>}
   */
  async pay(method) {
    await this.paymentMethodSelect.selectOption({ label: method });
    await this.confirmButton.click();
  }

  /**
   * Place the order. The site uses the same button as for paying.
   * @returns {Promise<void>}
   */
  async confirmOrder() {
    await this.confirmButton.click();
  }
}
