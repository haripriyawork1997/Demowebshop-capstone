export class CartPage {
  constructor(page) {
    this.page = page;
    this.countryDropdown = page.locator('#CountryId');
    this.stateDropdown = page.locator('#StateProvinceId');
    this.zipPostalCodeInput = page.locator('#ZipPostalCode');
    this.estimateShippingButton = page.locator('input[name="estimateshipping"]');
    this.termsOfServiceCheckbox = page.locator('#termsofservice');
    this.checkoutButton = page.locator('#checkout');
    this.cartProductName = page.locator('.cart .product-name').first();
  }

  async checkTermsOfService() {
    await this.termsOfServiceCheckbox.waitFor({ state: 'visible', timeout: 10000 });
    await this.termsOfServiceCheckbox.check();
  }

  async fillEstimateShipping(country, zipCode) {
    await this.countryDropdown.selectOption({ label: country });
    await this.zipPostalCodeInput.fill(zipCode);
    await this.estimateShippingButton.click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}