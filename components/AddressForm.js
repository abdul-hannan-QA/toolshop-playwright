// @ts-check

/** The address fields shared by the checkout and registration pages. */
export class AddressForm {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators
    this.countrySelect = page.getByTestId('country');
    this.postalCodeInput = page.getByTestId('postal_code');
    this.houseNumberInput = page.getByTestId('house_number');
    this.streetInput = page.getByTestId('street');
  }

  /**
   * Fill in the address.
   * The site looks up street, city and state itself. An order sent before
   * that lookup has finished is rejected, so wait for it.
   * @param {import('../test-data/addresses.js').Address} address
   * @returns {Promise<void>}
   */
  async fill(address) {
    await this.countrySelect.selectOption({ label: address.country });
    await this.postalCodeInput.fill(address.postalCode);
    const lookup = this.page.waitForResponse((response) =>
      response.url().includes(`house_number=${address.houseNumber}`),
    );
    await this.houseNumberInput.fill(address.houseNumber);
    await (await lookup).finished();
  }
}
