import { test, expect } from '../../fixtures/test.js';

test('brand list returns brands with the expected fields', async ({ brandsApi }) => {
  const response = await brandsApi.getBrands();
  expect(response.status()).toBe(200);

  // Unlike products, brands come as a plain array without a "data" field.
  const brands = await response.json();
  expect(brands.length).toBeGreaterThan(0);
  for (const brand of brands) {
    expect(brand).toMatchObject({ id: expect.any(String), name: expect.any(String) });
  }
});
