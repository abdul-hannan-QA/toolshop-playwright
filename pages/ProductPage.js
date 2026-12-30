// @ts-check

export class ProductPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators
    this.category = page.getByLabel('category', { exact: true });
    this.name = page.getByTestId('product-name');
    this.price = page.getByTestId('unit-price');
    this.quantityInput = page.getByTestId('quantity');
    this.addToCartButton = page.getByTestId('add-to-cart');
  }

  /**
   * Open a product page.
   * @param {string} link Link taken from the product list
   * @returns {Promise<void>}
   */
  async goto(link) {
    await this.page.goto(link);
  }

  /**
   * Read the name and price of the product.
   * @returns {Promise<{ name: string, price: number }>}
   */
  async getDetails() {
    // Read the price first: it exists only here, so this waits for the page to open.
    const price = Number(await this.price.innerText());
    const name = (await this.name.innerText()).trim();
    return { name, price };
  }

  /**
   * Add the product to the cart.
   * @param {number} quantity
   * @returns {Promise<void>}
   */
  async addToCart(quantity) {
    await this.quantityInput.fill(String(quantity));
    await this.addToCartButton.click();
  }
}
