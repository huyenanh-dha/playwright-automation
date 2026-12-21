import { test, expect } from '../fixtures/test-fixtures';

test('TC01: Login successful with valid credentials', async ({ loginPage, page }) => {
  await loginPage.goto();
  await loginPage.login('tomsmith', 'SuperSecretPassword!');

  await expect(page).toHaveURL(/\/secure/);
  await expect(loginPage.flash).toContainText('You logged into a secure area!');
});

test('TC02: Login fail with invalid credentials', async ({ loginPage, page }) => {
  await loginPage.goto();
  await loginPage.login('toms', 'SuperSecretPassword!');

  await expect(page).toHaveURL(/\/login/);
  await expect(loginPage.flash).toContainText('Your username is invalid!');
});
