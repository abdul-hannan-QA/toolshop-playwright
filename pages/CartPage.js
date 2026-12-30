// @ts-check

/** The cart is the first step of the checkout page. */
export class CartPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators
    this.productTitle = page.getByTestId('product-title');
    this.quantityInput = page.getByTestId('product-quantity');
    this.linePrice = page.getByTestId('line-price');
    this.total = page.getByTestId('cart-total');
    this.emptyMessage = page.getByText('The cart is empty.');
    // This button has no test id, role or name, so CSS is the only option.
    this.removeButton = page.locator('a.btn-danger');
  }

  /**
   * Change the quantity of the product in the cart.
   * @param {number} quantity
   * @returns {Promise<void>}
   */
  async changeQuantity(quantity) {
    await this.quantityInput.fill(String(quantity));
    // The site saves the new quantity when the field loses focus.
    await this.quantityInput.blur();
  }

  /**
   * Remove the product from the cart.
   * @returns {Promise<void>}
   */
  async removeProduct() {
    await this.removeButton.click();
  }
}
