import { test as base, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { HomePage } from '../pages/HomePage.js';
import { ProductPage } from '../pages/ProductPage.js';
import { WishlistComparePage } from '../pages/WishlistComparePage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';
import { captureFailureScreenshot } from '../utils/screenshotHelper.js';
import testData from '../test-data/testData.json' with { type: 'json' };

export const test = base.extend({
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  wishlistComparePage: async ({ page }, use) => {
    await use(new WishlistComparePage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  data: async ({}, use) => {
    await use(testData);
  },
});

test.afterEach(async ({ page }, testInfo) => {
  await captureFailureScreenshot(page, testInfo);
});

export { expect };