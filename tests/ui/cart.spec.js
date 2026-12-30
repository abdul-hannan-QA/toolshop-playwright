import { test, expect } from '../../fixtures/test.js';
import { formatPrice } from '../../utils/price.js';

test('cart shows the added product and the correct total', async ({
  homePage, productPage, header, cartPage,
}) => {
  await homePage.goto();
  await homePage.openFirstInStockProduct();
  const { name, price } = await productPage.getDetails();
  await productPage.addToCart(2);
  await expect(header.cartQuantity).toHaveText('2');

  await header.openCart();

  await expect(cartPage.productTitle).toHaveText(name);
  await expect(cartPage.quantityInput).toHaveValue('2');
  await expect(cartPage.linePrice).toHaveText(formatPrice(price * 2));
  await expect(cartPage.total).toHaveText(formatPrice(price * 2));
});

test('changing the quantity updates the total', async ({
  homePage, productPage, header, cartPage,
}) => {
  await homePage.goto();
  await homePage.openFirstInStockProduct();
  const { price } = await productPage.getDetails();
  await productPage.addToCart(1);
  await header.openCart();
  await expect(cartPage.total).toHaveText(formatPrice(price));

  await cartPage.changeQuantity(3);

  await expect(cartPage.total).toHaveText(formatPrice(price * 3));
  await expect(header.cartQuantity).toHaveText('3');
});

test('removing the only product empties the cart', async ({
  homePage, productPage, header, cartPage,
}) => {
  await homePage.goto();
  await homePage.openFirstInStockProduct();
  await productPage.addToCart(1);
  await header.openCart();
  await expect(cartPage.productTitle).toBeVisible();

  await cartPage.removeProduct();

  await expect(cartPage.emptyMessage).toBeVisible();
  await expect(cartPage.productTitle).toHaveCount(0);
});
