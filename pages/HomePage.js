export class HomePage {
  constructor(page) {
    this.page = page;
    this.topMenuLinks = page.locator('.top-menu > li > a');
    this.newsletterEmailInput = page.locator('#newsletter-email');
    this.newsletterSubscribeButton = page.locator('#newsletter-subscribe-button');
    this.newsletterResultBlock = page.locator('#newsletter-result-block');
    this.pollVoteButton = page.locator('#vote-poll-1');
    this.pollResultBlock = page.locator('.poll-results');
    this.footerColumnHeaders = page.locator('.footer-menu-wrapper .column h3');
    this.wishlistLink = page.locator('.header-links a[href="/wishlist"]');
    this.shoppingCartLink = page.locator('#topcartlink a.ico-cart');
  }

  async goto() {
    await this.page.goto('/');
  }

  getCategoryLink(categoryName) {
    return this.page.locator('.top-menu > li > a', { hasText: categoryName }).first();
  }

  async openCategory(categoryName) {
    await this.getCategoryLink(categoryName).click();
  }

  async voteInCommunityPoll(optionText) {
    const optionLabel = this.page.locator('.poll-options label', { hasText: optionText });
    await optionLabel.click();
    await this.pollVoteButton.click();
  }

  async subscribeNewsletter(email) {
    await this.newsletterEmailInput.fill(email);
    await this.newsletterSubscribeButton.click();
  }

  getFooterHeader(headerText) {
    return this.page.locator('.footer-menu-wrapper .column h3', { hasText: headerText });
  }

  getFooterLink(linkText) {
    return this.page.locator('.footer-menu-wrapper a', { hasText: linkText });
  }

  async goToWishlist() {
    await this.wishlistLink.click();
  }

  async goToShoppingCart() {
    await this.shoppingCartLink.click();
  }
}