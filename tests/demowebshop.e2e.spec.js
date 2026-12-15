import { test, expect } from '../fixtures/baseFixtures.js';
import { generateUniqueEmail } from '../utils/commonHelper.js';

test.describe.serial('Demo Web Shop End-to-End Capstone Suite', () => {
  let registeredEmail;

  test('Flow 1 - Register, Login, Laptop COD Checkout, and Add Jewelry to Wishlist', async ({
    page,
    registerPage,
    loginPage,
    homePage,
    productPage,
    cartPage,
    checkoutPage,
    wishlistComparePage,
    data,
  }) => {
    registeredEmail = generateUniqueEmail(data.user.emailPrefix, data.user.emailDomain);

    // 1. Register user
    await registerPage.goto();
    await registerPage.registerUser({
      gender: data.user.gender,
      firstName: data.user.firstName,
      lastName: data.user.lastName,
      email: registeredEmail,
      password: data.user.password,
    });
    await expect(registerPage.resultMessage).toHaveText('Your registration completed');
    await registerPage.clickContinue();

    // 2. Log in with the newly registered email and password
    await loginPage.logoutIfSignedIn();
    await loginPage.goto();
    await loginPage.login(registeredEmail, data.user.password);
    await expect(loginPage.logoutLink).toBeVisible();

    // 3. Select Computers -> Notebooks -> 14.1-inch Laptop -> Add to cart
    await homePage.openCategory(data.laptopOrder.category);
    await productPage.selectSubCategory(data.laptopOrder.subCategory);
    await productPage.openProduct(data.laptopOrder.productName);
    await productPage.addProductToCart();

    // 4. Shopping Cart: fill Estimate Shipping (India, 123456), check Terms of Service, and Checkout
    await homePage.goToShoppingCart();
    await cartPage.fillEstimateShipping(
      data.laptopOrder.billing.country,
      data.laptopOrder.billing.zipCode
    );
    await cartPage.checkTermsOfService();
    await cartPage.proceedToCheckout();

    // 5. Checkout steps
    await expect(checkoutPage.billingSection).toBeVisible();
    await checkoutPage.fillBillingAddressIfNeeded(data.laptopOrder.billing);

    await expect(checkoutPage.shippingSection).toBeVisible();
    await checkoutPage.continueShippingAddress();

    await expect(checkoutPage.shippingMethodSection).toBeVisible();
    await checkoutPage.selectGroundAndContinue();

    await expect(checkoutPage.paymentMethodSection).toBeVisible();
    await checkoutPage.selectCashOnDeliveryAndContinue();

    await expect(checkoutPage.paymentInfoSection).toBeVisible();
    await checkoutPage.continuePaymentInformation();

    await expect(checkoutPage.confirmOrderSection).toBeVisible();
    await expect(checkoutPage.orderReviewDetails).toBeVisible();
    await expect(checkoutPage.confirmOrderProductName).toContainText(data.laptopOrder.productName);
    await checkoutPage.confirmOrder();

    // 6. Verify Thank you / order processed confirmation
    await expect(checkoutPage.thankYouHeading).toHaveText('Thank you');
    await expect(checkoutPage.orderSuccessMessage).toHaveText(
      'Your order has been successfully processed!'
    );
    await expect(page).toHaveURL(/checkout\/completed/);

    // 7. Click Jewelry in header -> Click Black & White Diamond Heart image -> Add to wishlist -> Click Wishlist in top-right header
    await homePage.openCategory('JEWELRY');
    await productPage.openProductByImage('Black & White Diamond Heart');
    await productPage.addProductToWishlist();
    await homePage.goToWishlist();
    await expect(page).toHaveURL(/\/wishlist/);
    await expect(wishlistComparePage.wishlistProductRows).toContainText('Black & White Diamond Heart');
  });

  test('Flow 2 - Home Page Title, Categories, Community Poll, Newsletter, and Footer', async ({
    page,
    loginPage,
    homePage,
    data,
  }) => {
    await loginPage.goto();
    await loginPage.login(registeredEmail, data.user.password);

    await homePage.goto();
    await expect(page).toHaveTitle(data.homePage.expectedTitle);

    for (const category of data.homePage.categories) {
      await expect(homePage.getCategoryLink(category)).toBeVisible();
      await expect(homePage.getCategoryLink(category)).toBeEnabled();
    }

    await homePage.voteInCommunityPoll(data.homePage.pollOption);
    await expect(homePage.pollResultBlock).toBeVisible();

    await homePage.subscribeNewsletter(registeredEmail);
    await expect(homePage.newsletterResultBlock).toContainText('Thank you for signing up!');

    for (const header of data.homePage.footerHeaders) {
      await expect(homePage.getFooterHeader(header)).toBeVisible();
    }
  });

  test('Flow 3 - Fiction Book Review and Compare List with 2 Books', async ({
    loginPage,
    homePage,
    productPage,
    wishlistComparePage,
    data,
  }) => {
    await loginPage.goto();
    await loginPage.login(registeredEmail, data.user.password);

    await homePage.goto();
    await homePage.openCategory('BOOKS');
    await productPage.openProduct(data.books.reviewBook);
    await productPage.submitProductReview(data.books.review);
    await expect(productPage.reviewResultMessage).toContainText('Product review is successfully added.');

    for (const bookName of data.books.compareBooks) {
      await homePage.openCategory('BOOKS');
      await productPage.openProduct(bookName);
      await productPage.addProductToCompareList();
    }

    await wishlistComparePage.gotoCompareList();
    for (const bookName of data.books.compareBooks) {
      await expect(wishlistComparePage.compareTable).toContainText(bookName);
    }
  });
});