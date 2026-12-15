export class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.locator('#Email');
    this.passwordInput = page.locator('#Password');
    this.loginButton = page.locator('input.login-button');
    this.logoutLink = page.locator('.ico-logout');
  }

  async goto() {
    await this.page.goto('/login');
  }

  async logoutIfSignedIn() {
    if (await this.logoutLink.isVisible()) {
      await this.logoutLink.click();
    }
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}