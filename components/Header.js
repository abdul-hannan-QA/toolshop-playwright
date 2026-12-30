// @ts-check

/** The menu bar at the top of every page. */
export class Header {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators (the cart link appears only when the cart has a product)
    this.cartLink = page.getByTestId('nav-cart');
    this.cartQuantity = page.getByTestId('cart-quantity');
    this.signInLink = page.getByTestId('nav-sign-in');
    this.userMenu = page.getByTestId('nav-menu');
    this.signOutLink = page.getByTestId('nav-sign-out');
  }

  /**
   * Open the cart.
   * @returns {Promise<void>}
   */
  async openCart() {
    await this.cartLink.click();
  }

  /**
   * Log out through the user menu.
   * @returns {Promise<void>}
   */
  async signOut() {
    await this.userMenu.click();
    await this.signOutLink.click();
  }
}
