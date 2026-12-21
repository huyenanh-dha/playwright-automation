import { test as base } from '@playwright/test';
import { FormAuthenticationPage } from '../pages/form-authentication.page';
import { CheckboxesPage } from '../pages/checkboxes.page';
import { DropdownPage } from '../pages/dropdown.page';
import { StatusCodesPage } from '../pages/status-codes.page';
import { FileUploadPage } from '../pages/file-upload.page';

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
