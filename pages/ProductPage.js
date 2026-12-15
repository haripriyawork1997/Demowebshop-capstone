export class ProductPage {
  constructor(page) {
    this.page = page;
    this.addToWishlistButton = page.locator('input[id^="add-to-wishlist-button-"]');
    this.addToCompareListButton = page.locator('input[value="Add to compare list"]');
    this.addToCartButton = page.locator('input[id^="add-to-cart-button-"]');
    this.addYourReviewLink = page.locator('a', { hasText: 'Add your review' });
    this.reviewTitleInput = page.locator('#AddProductReview_Title');
    this.reviewTextInput = page.locator('#AddProductReview_ReviewText');
    this.excellentRatingRadio = page.locator('#addproductrating_5');
    this.submitReviewButton = page.locator('input[name="add-review"]');
    this.reviewResultMessage = page.locator('div.result').first();
    this.notificationBar = page.locator('#bar-notification');
  }

  async selectSubCategory(subCategoryName) {
    await this.page.locator('.sub-category-item h2 a', { hasText: subCategoryName }).click();
  }

  async openProduct(productName) {
    await this.page.locator('.product-title a', { hasText: productName }).first().click();
  }

  async openProductByImage(productName) {
    const productCard = this.page.locator('.product-item', { hasText: productName }).first();
    await productCard.locator('.picture a').click();
  }

  async addProductToWishlist() {
    await this.addToWishlistButton.click();
    await this.notificationBar.waitFor({ state: 'visible' });
  }

  async addProductToCompareList() {
    await this.addToCompareListButton.click();
  }

  async addProductToCart() {
    await this.addToCartButton.click();
    await this.notificationBar.waitFor({ state: 'visible' });
  }

  async submitProductReview({ title, text }) {
    await this.addYourReviewLink.click();
    await this.reviewTitleInput.fill(title);
    await this.reviewTextInput.fill(text);
    await this.excellentRatingRadio.check();
    await this.submitReviewButton.click();
  }
}