// @ts-check

export class HomePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators
    this.searchInput = page.getByTestId('search-query');
    this.searchButton = page.getByTestId('search-submit');
    this.resetButton = page.getByTestId('search-reset');
    // The site shows this element only after the search results have loaded.
    this.searchCompleted = page.getByTestId('search_completed');
    this.searchTerm = page.getByTestId('search-term');
    this.productNames = page.getByTestId('product-name');
    this.noResults = page.getByTestId('no-results');
    this.sortSelect = page.getByTestId('sort');
    this.sortingCompleted = page.getByTestId('sorting_completed');
    this.filterCompleted = page.getByTestId('filter_completed');
    this.productPrices = page.getByTestId('product-price');
    // Matches product-<ID> but not product-name or product-price.
    this.productCards = page.getByTestId(/^product-[0-9A-Z]+$/);
  }

  /**
   * Open the home page and wait for the first product list.
   * A search made before the list has loaded gets overwritten by it.
   * @returns {Promise<void>}
   */
  async goto() {
    await this.page.goto('/');
    await this.productNames.first().waitFor();
  }

  /**
   * Search for products.
   * @param {string} text
   * @returns {Promise<void>}
   */
  async search(text) {
    await this.searchInput.fill(text);
    await this.searchButton.click();
  }

  /**
   * Clear the search and show all products again.
   * @returns {Promise<void>}
   */
  async resetSearch() {
    await this.resetButton.click();
  }

  /**
   * Read the name of the first product in the list.
   * @returns {Promise<string>}
   */
  async getFirstProductName() {
    return (await this.productNames.first().innerText()).trim();
  }

  /**
   * Open the first product that can be bought.
   * @returns {Promise<void>}
   */
  async openFirstInStockProduct() {
    const outOfStock = this.page.getByTestId('out-of-stock');
    await this.productCards.filter({ hasNot: outOfStock }).first().click();
  }

  /**
   * Sort the product list.
   * @param {string} label Visible option text, e.g. 'Price (Low - High)'
   * @returns {Promise<void>}
   */
  async sortBy(label) {
    await this.sortSelect.selectOption({ label });
  }

  /**
   * Show only products of one category.
   * @param {string} category
   * @returns {Promise<void>}
   */
  async filterByCategory(category) {
    await this.page.getByRole('checkbox', { name: category, exact: true }).check();
  }

  /**
   * Read all visible product names.
   * @returns {Promise<string[]>}
   */
  async getProductNames() {
    const names = await this.productNames.allInnerTexts();
    return names.map((name) => name.trim());
  }

  /**
   * Read all visible prices as numbers, e.g. '$14.15' becomes 14.15.
   * @returns {Promise<number[]>}
   */
  async getPrices() {
    const texts = await this.productPrices.allInnerTexts();
    return texts.map((text) => Number(text.replace('$', '')));
  }

  /**
   * Read the link of every visible product.
   * @returns {Promise<string[]>}
   */
  async getProductLinks() {
    return this.productCards.evaluateAll((cards) =>
      cards.map((card) => card.getAttribute('href') ?? ''),
    );
  }
}
