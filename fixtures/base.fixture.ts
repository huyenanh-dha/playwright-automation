import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { CheckboxesPage } from '../pages/checkboxes.page';
import { DropdownPage } from '../pages/dropdown.page';
import { StatusCodesPage } from '../pages/status-codes.page';
import { UploadPage } from '../pages/file-upload.page';

type MyFixtures = {
  loginPage: LoginPage;
  checkboxesPage: CheckboxesPage;
  dropdownPage: DropdownPage;
  statusCodesPage: StatusCodesPage;
  uploadPage: UploadPage;
};

export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => { await use(new LoginPage(page)); },
  checkboxesPage: async ({ page }, use) => { await use(new CheckboxesPage(page)); },
  dropdownPage: async ({ page }, use) => { await use(new DropdownPage(page)); },
  statusCodesPage: async ({ page }, use) => { await use(new StatusCodesPage(page)); },
  uploadPage: async ({ page }, use) => { await use(new UploadPage(page)); },
});

export { expect } from '@playwright/test';
