import { Page, Locator } from '@playwright/test';

export class DropdownPage {
  readonly page: Page;
  readonly dropdown: Locator;
  readonly fruits: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dropdown = page.getByRole('combobox');   // TC04: <select> chọn 1 giá trị
    this.fruits = page.getByRole('listbox');      // TC05: <select multiple>
  }

  async goto() {
    await this.page.goto('/dropdown');
  }

  // Trang jsbin bị Cloudflare chặn bot nên dựng lại đúng đoạn HTML của trang đó
  async gotoMultiple() {
    await this.page.setContent(`
      <select multiple id="fruits">
        <option value="banana">Banana</option>
        <option value="apple">Apple</option>
        <option value="orange">Orange</option>
        <option value="grape">Grape</option>
      </select>
    `);
  }
}
