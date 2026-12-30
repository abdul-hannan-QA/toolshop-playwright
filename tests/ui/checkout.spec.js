import { test, expect } from '../../fixtures/test.js';
import { billingAddress } from '../../test-data/addresses.js';
import { customer, guest } from '../../test-data/users.js';

// Every test starts at the sign-in step with one product in its own cart.
test.beforeEach(async ({ homePage, productPage, header, checkoutPage }) => {
  await homePage.goto();
  await homePage.openFirstInStockProduct();
  await productPage.addToCart(1);
  await header.openCart();
  await checkoutPage.proceedFromCart();
});

test('customer can place an order', async ({ loginPage, checkoutPage }) => {
  // The checkout shows the same login form as the login page.
  await loginPage.login(customer.email, customer.password);
  await checkoutPage.continueAsCustomer();
  // Wait until the site has filled the form with the customer's profile.
  await expect(checkoutPage.addressForm.streetInput).not.toHaveValue('');
  await checkoutPage.fillAddress(billingAddress);
  await checkoutPage.proceedToPayment();

  await checkoutPage.pay('Cash on Delivery');
  await expect(checkoutPage.paymentSuccess).toHaveText('Payment was successful');
  await checkoutPage.confirmOrder();

  // The invoice number is new for every order, so check only its format.
  await expect(checkoutPage.orderConfirmation).toHaveText(/invoice number is INV-\d+/);
});

test('guest can place an order', async ({ checkoutPage }) => {
  await checkoutPage.continueAsGuest(guest);
  await checkoutPage.fillAddress(billingAddress);
  await checkoutPage.proceedToPayment();

  await checkoutPage.pay('Cash on Delivery');
  await expect(checkoutPage.paymentSuccess).toHaveText('Payment was successful');
  await checkoutPage.confirmOrder();

  await expect(checkoutPage.orderConfirmation).toHaveText(/invoice number is INV-\d+/);
});

test('payment is blocked until the address is filled in', async ({ checkoutPage }) => {
  await checkoutPage.continueAsGuest(guest);
  await expect(checkoutPage.proceedToPaymentButton).toBeDisabled();

  await checkoutPage.fillAddress(billingAddress);

  await expect(checkoutPage.proceedToPaymentButton).toBeEnabled();
});

test('order cannot be confirmed without a payment method', async ({ checkoutPage }) => {
  await checkoutPage.continueAsGuest(guest);
  await checkoutPage.fillAddress(billingAddress);
  await checkoutPage.proceedToPayment();
  await expect(checkoutPage.confirmButton).toBeDisabled();

  await checkoutPage.paymentMethodSelect.selectOption({ label: 'Cash on Delivery' });

  // Do not click the button, so no order is placed.
  await expect(checkoutPage.confirmButton).toBeEnabled();
});
