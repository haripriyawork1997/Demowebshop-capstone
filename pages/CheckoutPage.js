export class CheckoutPage {
  constructor(page) {
    this.page = page;
    // Billing Address
    this.billingSection = page.locator('#opc-billing');
    this.billingAddressSelect = page.locator('#billing-address-select');
    this.billingCountry = page.locator('#BillingNewAddress_CountryId');
    this.billingState = page.locator('#BillingNewAddress_StateProvinceId');
    this.billingCity = page.locator('#BillingNewAddress_City');
    this.billingAddress1 = page.locator('#BillingNewAddress_Address1');
    this.billingZipCode = page.locator('#BillingNewAddress_ZipPostalCode');
    this.billingPhoneNumber = page.locator('#BillingNewAddress_PhoneNumber');
    this.billingContinueButton = page.locator('#billing-buttons-container input[value="Continue"]');

    // Shipping Address
    this.shippingSection = page.locator('#opc-shipping');
    this.shippingContinueButton = page.locator('#shipping-buttons-container input[value="Continue"]');

    // Shipping Method
    this.shippingMethodSection = page.locator('#opc-shipping_method');
    this.groundShippingRadio = page.locator('input[value*="Ground"]');
    this.shippingMethodContinueButton = page.locator('#shipping-method-buttons-container input[value="Continue"]');

    // Payment Method
    this.paymentMethodSection = page.locator('#opc-payment_method');
    this.codRadio = page.locator('input[value="Payments.CashOnDelivery"]');
    this.paymentMethodContinueButton = page.locator('#payment-method-buttons-container input[value="Continue"]');

    // Payment Information
    this.paymentInfoSection = page.locator('#opc-payment_info');
    this.paymentInfoContinueButton = page.locator('#payment-info-buttons-container input[value="Continue"]');

    // Confirm Order
    // Confirm Order
    this.confirmOrderSection = page.locator('#opc-confirm_order');
    this.orderReviewDetails = page.locator('.order-review-data');
    this.confirmOrderProductName = page.locator('.order-summary-content .cart .product-name, .cart .product-name').first();
    this.confirmButton = page.locator('#confirm-order-buttons-container input[value="Confirm"]');

    // Thank You / Order Completed
    this.thankYouHeading = page.locator('.page-title h1');
    this.orderSuccessMessage = page.locator('.order-completed .title strong');
  }

  async fillBillingAddressIfNeeded(billing) {
    if (await this.billingCity.isVisible()) {
      await this.billingCountry.selectOption({ label: billing.country });
      await this.billingState.selectOption({ label: billing.state });
      await this.billingCity.fill(billing.city);
      await this.billingAddress1.fill(billing.address1);
      await this.billingZipCode.fill(billing.zipCode);
      await this.billingPhoneNumber.fill(billing.phoneNumber);
    }
    await this.billingContinueButton.click();
  }

  async continueShippingAddress() {
    await this.shippingContinueButton.click();
  }

  async selectGroundAndContinue() {
    if (await this.groundShippingRadio.count()) {
      await this.groundShippingRadio.first().check();
    }
    await this.shippingMethodContinueButton.click();
  }

  async selectCashOnDeliveryAndContinue() {
    await this.codRadio.check();
    await this.paymentMethodContinueButton.click();
  }

  async continuePaymentInformation() {
    await this.paymentInfoContinueButton.click();
  }

  async confirmOrder() {
    await this.confirmButton.click();
  }
}