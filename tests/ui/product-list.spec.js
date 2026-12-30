import { test, expect } from '../../fixtures/test.js';

test('products can be sorted by price, low to high', async ({ homePage }) => {
  await homePage.goto();
  await homePage.sortBy('Price (Low - High)');
  await expect(homePage.sortingCompleted).toBeVisible();

  const prices = await homePage.getPrices();
  expect(prices.length).toBeGreaterThan(1);
  // Sort a copy ourselves and compare it with what the site shows.
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

test('products can be sorted by price, high to low', async ({ homePage }) => {
  await homePage.goto();
  await homePage.sortBy('Price (High - Low)');
  await expect(homePage.sortingCompleted).toBeVisible();

  const prices = await homePage.getPrices();
  expect(prices.length).toBeGreaterThan(1);
  expect(prices).toEqual([...prices].sort((a, b) => b - a));
});

test('category filter shows only products of that category', async ({ homePage, productPage }) => {
  await homePage.goto();
  await homePage.filterByCategory('Pliers');
  await expect(homePage.filterCompleted).toBeVisible();

  const links = await homePage.getProductLinks();
  expect(links.length).toBeGreaterThan(0);
  // The list does not show categories, so check each product page.
  for (const link of links) {
    await productPage.goto(link);
    await expect(productPage.category).toHaveText('Pliers');
  }
});

test('products can be sorted by name, A to Z', async ({ homePage }) => {
  await homePage.goto();
  await homePage.sortBy('Name (A - Z)');
  await expect(homePage.sortingCompleted).toBeVisible();

  const names = await homePage.getProductNames();
  expect(names.length).toBeGreaterThan(1);
  expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
});

test('product page shows the same price as the list', async ({ homePage, productPage }) => {
  await homePage.goto();
  const [listPrice] = await homePage.getPrices();
  const [link] = await homePage.getProductLinks();

  await productPage.goto(link);

  const { price } = await productPage.getDetails();
  expect(price).toBe(listPrice);
});
