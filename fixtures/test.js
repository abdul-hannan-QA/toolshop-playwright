// @ts-check
import { test as base, expect } from '@playwright/test';
import { BrandsApi } from '../api/BrandsApi.js';
import { ProductsApi } from '../api/ProductsApi.js';
import { UsersApi } from '../api/UsersApi.js';
import { Header } from '../components/Header.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';
import { ContactPage } from '../pages/ContactPage.js';
import { HomePage } from '../pages/HomePage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { ProductPage } from '../pages/ProductPage.js';
import { RegisterPage } from '../pages/RegisterPage.js';

/**
 * @typedef {object} ApiFixtures
 * @property {BrandsApi} brandsApi
 * @property {ProductsApi} productsApi
 * @property {UsersApi} usersApi
 */

/**
 * @typedef {object} PageFixtures
 * @property {CartPage} cartPage
 * @property {CheckoutPage} checkoutPage
 * @property {ContactPage} contactPage
 * @property {Header} header
 * @property {HomePage} homePage
 * @property {LoginPage} loginPage
 * @property {ProductPage} productPage
 * @property {RegisterPage} registerPage
 */

/** @type {import('@playwright/test').Fixtures<ApiFixtures, {}, import('@playwright/test').PlaywrightTestArgs>} */
const apiFixtures = {
  // `request` sends HTTP calls without opening a browser.
  brandsApi: async ({ request }, use) => {
    await use(new BrandsApi(request));
  },
  productsApi: async ({ request }, use) => {
    await use(new ProductsApi(request));
  },
  usersApi: async ({ request }, use) => {
    await use(new UsersApi(request));
  },
};

/** @type {import('@playwright/test').Fixtures<PageFixtures, {}, import('@playwright/test').PlaywrightTestArgs>} */
const pageFixtures = {
  // Give each test its own page objects, connected to that test's browser tab.
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  contactPage: async ({ page }, use) => {
    await use(new ContactPage(page));
  },
  header: async ({ page }, use) => {
    await use(new Header(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },
};

export const test = base.extend(apiFixtures).extend(pageFixtures);
export { expect };
