import { test, expect } from '../../fixtures/test.js';

test('search shows only matching products', async ({ homePage }) => {
  await homePage.goto();
  // Take a name from the site itself, because product data can reset.
  const productName = await homePage.getFirstProductName();

  await homePage.search(productName);

  await expect(homePage.searchCompleted).toBeVisible();
  await expect(homePage.searchTerm).toHaveText(productName);
  // At least one product matches, and no product is unrelated.
  await expect(homePage.productNames.filter({ hasText: productName })).not.toHaveCount(0);
  await expect(homePage.productNames.filter({ hasNotText: productName })).toHaveCount(0);
});

test('search for an unknown product shows a message', async ({ homePage }) => {
  await homePage.goto();
  await homePage.search('zzzz-no-such-product');

  await expect(homePage.noResults).toHaveText('There are no products found.');
  await expect(homePage.productNames).toHaveCount(0);
});

test('reset clears the search and shows products again', async ({ homePage }) => {
  await homePage.goto();
  await homePage.search('zzzz-no-such-product');
  await expect(homePage.noResults).toBeVisible();

  await homePage.resetSearch();

  await expect(homePage.searchTerm).toBeHidden();
  await expect(homePage.productNames).not.toHaveCount(0);
});

test('search ignores upper and lower case', async ({ homePage }) => {
  await homePage.goto();
  const productName = await homePage.getFirstProductName();

  await homePage.search(productName.toLowerCase());

  await expect(homePage.searchCompleted).toBeVisible();
  await expect(homePage.productNames.filter({ hasText: productName })).not.toHaveCount(0);
});
