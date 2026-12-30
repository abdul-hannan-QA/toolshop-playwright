// @ts-check

/** Calls to the /products part of the API. */
export class ProductsApi {
  /**
   * @param {import('@playwright/test').APIRequestContext} request
   */
  constructor(request) {
    this.request = request;
  }

  /**
   * Get the first page of products.
   * @returns {Promise<import('@playwright/test').APIResponse>}
   */
  async getProducts() {
    return this.request.get('/products');
  }

  /**
   * Get one product.
   * @param {string} id
   * @returns {Promise<import('@playwright/test').APIResponse>}
   */
  async getProduct(id) {
    return this.request.get(`/products/${id}`);
  }

  /**
   * Search products by name.
   * @param {string} text
   * @returns {Promise<import('@playwright/test').APIResponse>}
   */
  async search(text) {
    return this.request.get('/products/search', { params: { q: text } });
  }
}
