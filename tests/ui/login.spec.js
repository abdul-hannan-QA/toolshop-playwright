import { test, expect } from '../../fixtures/test.js';
import { customer, invalidEmailUser, unknownUser } from '../../test-data/users.js';

test('customer can log in with valid credentials', async ({ page, loginPage }) => {
  await loginPage.goto();
  await loginPage.login(customer.email, customer.password);

  await expect(page).toHaveURL(/\/account$/);
  await expect(page.getByTestId('page-title')).toHaveText('My account');
});

test('login fails with invalid credentials', async ({ page, loginPage }) => {
  await loginPage.goto();
  await loginPage.login(unknownUser.email, unknownUser.password);

  await expect(loginPage.loginError).toHaveText('Invalid email or password');
  await expect(page).toHaveURL(/\/auth\/login$/);
});

test('empty login form shows required field errors', async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.submit();

  await expect(loginPage.emailError).toHaveText('Email is required');
  await expect(loginPage.passwordError).toHaveText('Password is required');
});

test('badly formed email shows an error', async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.login(invalidEmailUser.email, invalidEmailUser.password);

  await expect(loginPage.emailError).toHaveText('Email format is invalid');
});

test('customer can log out', async ({ page, loginPage, header }) => {
  await loginPage.goto();
  await loginPage.login(customer.email, customer.password);
  await expect(page).toHaveURL(/\/account$/);
  await expect(header.signInLink).toBeHidden();

  await header.signOut();

  await expect(header.signInLink).toBeVisible();
  // The account page is closed now, so the site sends the visitor to the login page.
  await page.goto('/account');
  await expect(page).toHaveURL(/\/auth\/login$/);
});
