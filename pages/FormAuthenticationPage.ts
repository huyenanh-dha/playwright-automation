import { Page, Locator } from '@playwright/test';

export class FormAuthenticationPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly successMessage: Locator;
  readonly invalidUsernameMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = page.getByLabel('Username');
    this.password = page.getByLabel('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.successMessage = page.getByText('You logged into a secure area!');
    this.invalidUsernameMessage = page.getByText('Your username is invalid!');
  }

  async goto() {
    await this.page.goto('/login');
  }

  async login(user: string, pass: string) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }
}
