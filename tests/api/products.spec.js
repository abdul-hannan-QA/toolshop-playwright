import { test, expect } from '../../fixtures/test.js';

test('product list returns products with the expected fields', async ({ productsApi }) => {
  const response = await productsApi.getProducts();
  expect(response.status()).toBe(200);

  const { data: products } = await response.json();
  expect(products.length).toBeGreaterThan(0);
  // Check the type of each field, not its value, because the data can reset.
  for (const product of products) {
    expect(product).toMatchObject({
      id: expect.any(String),
      name: expect.any(String),
      price: expect.any(Number),
    });
  }
});

test('one product has the same details as in the list', async ({ productsApi }) => {
  const { data: products } = await (await productsApi.getProducts()).json();
  const { id, name, price } = products[0];

  const response = await productsApi.getProduct(id);

  expect(response.status()).toBe(200);
  expect(await response.json()).toMatchObject({ id, name, price });
});

test('search returns only matching products', async ({ productsApi }) => {
  const { data: products } = await (await productsApi.getProducts()).json();
  const { name } = products[0];

  const response = await productsApi.search(name);

  expect(response.status()).toBe(200);
  const { data: results } = await response.json();
  expect(results.length).toBeGreaterThan(0);
  for (const result of results) {
    expect(result.name).toContain(name);
  }
});

test('unknown product returns 404', async ({ productsApi }) => {
  const response = await productsApi.getProduct('does-not-exist');

  expect(response.status()).toBe(404);
  expect(await response.json()).toEqual({ message: 'Requested item not found' });
});
