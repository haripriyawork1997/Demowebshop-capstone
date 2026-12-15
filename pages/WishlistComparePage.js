export class WishlistComparePage {
  constructor(page) {
    this.page = page;
    this.wishlistProductRows = page.locator('.wishlist-content .cart-item-row');
    this.compareTable = page.locator('.compare-products-table');
    this.compareProductNames = page.locator('.compare-products-table .product-name a');
  }

  async gotoCompareList() {
    await this.page.goto('/compareproducts');
  }
}