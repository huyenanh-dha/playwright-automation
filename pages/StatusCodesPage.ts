import { Page, Locator } from '@playwright/test';

export class StatusCodesPage {
  readonly page: Page;
  readonly content: Locator;
  readonly hereLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.content = page.locator('#content');
    this.hereLink = page.getByRole('link', { name: 'here' });
  }

  async goto() {
    await this.page.goto('/status_codes');
  }

  async clickCode(code: number) {
    await this.page.getByRole('link', { name: String(code), exact: true }).click();
  }
}
