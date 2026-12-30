import { test, expect } from '../../fixtures/test.js';
import { billingAddress } from '../../test-data/addresses.js';
import { customer, newUser } from '../../test-data/users.js';

test('valid registration is sent and opens the login page', async ({ page, registerPage }) => {
  // Mock: answer instead of the server, so no real account is created.
  await page.route('**/users/register', (route) => route.fulfill({ status: 201, json: {} }));
  const registerRequest = page.waitForRequest('**/users/register');

  await registerPage.goto();
  await registerPage.register(newUser, billingAddress);

  // Check what the site would have sent to the real server.
  expect((await registerRequest).postDataJSON()).toMatchObject({
    first_name: newUser.firstName,
    last_name: newUser.lastName,
    email: newUser.email,
  });
  await expect(page).toHaveURL(/\/auth\/login$/);
});

test('registration with an existing email shows an error', async ({ page, registerPage }) => {
  await registerPage.goto();
  // Not mocked: the real server refuses this email, so no account is created.
  await registerPage.register({ ...newUser, email: customer.email }, billingAddress);

  await expect(registerPage.registerError).toHaveText(
    'A customer with this email address already exists.',
  );
  await expect(page).toHaveURL(/\/auth\/register$/);
});

test('empty registration form shows required field errors', async ({ registerPage }) => {
  await registerPage.goto();
  await registerPage.submit();

  await expect(registerPage.firstNameError).toHaveText('First name is required');
  await expect(registerPage.emailError).toHaveText('Email is required');
  await expect(registerPage.passwordError).toContainText('Password is required');
});
