import { test as base } from '@playwright/test';
import { FormAuthenticationPage } from '../pages/FormAuthenticationPage';
import { CheckboxesPage } from '../pages/CheckboxesPage';
import { DropdownPage } from '../pages/DropdownPage';
import { StatusCodesPage } from '../pages/StatusCodesPage';
import { FileUploadPage } from '../pages/FileUploadPage';

type MyFixtures = {
  formAuthenticationPage: FormAuthenticationPage;
  checkboxesPage: CheckboxesPage;
  dropdownPage: DropdownPage;
  statusCodesPage: StatusCodesPage;
  fileUploadPage: FileUploadPage;
};

export const test = base.extend<MyFixtures>({
  formAuthenticationPage: async ({ page }, use) => { await use(new FormAuthenticationPage(page)); },
  checkboxesPage: async ({ page }, use) => { await use(new CheckboxesPage(page)); },
  dropdownPage: async ({ page }, use) => { await use(new DropdownPage(page)); },
  statusCodesPage: async ({ page }, use) => { await use(new StatusCodesPage(page)); },
  fileUploadPage: async ({ page }, use) => { await use(new FileUploadPage(page)); },
});

export { expect } from '@playwright/test';
