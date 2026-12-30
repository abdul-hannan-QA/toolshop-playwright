// @ts-check

/** Calls to the /brands part of the API. */
export class BrandsApi {
  /**
   * @param {import('@playwright/test').APIRequestContext} request
   */
  constructor(request) {
    this.request = request;
  }

  /**
   * Get all brands.
   * @returns {Promise<import('@playwright/test').APIResponse>}
   */
  async getBrands() {
    return this.request.get('/brands');
  }
}
