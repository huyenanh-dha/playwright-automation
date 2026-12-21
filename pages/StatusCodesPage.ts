import { Page, Locator } from '@playwright/test';

export class StatusCodesPage {
  readonly page: Page;
  readonly hereLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.hereLink = page.getByRole('link', { name: 'here' });
  }

  async goto() {
    await this.page.goto('/status_codes');
  }

  async clickCode(code: number) {
    await this.page.getByRole('link', { name: String(code), exact: true }).click();
  }

  statusMessage(code: number): Locator {
    return this.page.getByText(`This page returned a ${code} status code`);
  }
}
