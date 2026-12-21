import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CheckboxesPage } from '../pages/CheckboxesPage';
import { DropdownPage } from '../pages/DropdownPage';
import { StatusCodesPage } from '../pages/StatusCodesPage';
import { UploadPage } from '../pages/UploadPage';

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
