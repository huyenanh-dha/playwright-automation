import { test, expect } from '../fixtures/base.fixture';

test('TC01: Form Authentication - Login successful with valid credentials', async ({ formAuthenticationPage, page }) => {
  // Step 1: Open browser and navigate to /login
  await formAuthenticationPage.goto();

  // Step 2: Fill in username with tomsmith
  await formAuthenticationPage.username.fill('tomsmith');

  // Step 3: Fill in password with SuperSecretPassword!
  await formAuthenticationPage.password.fill('SuperSecretPassword!');

  // Step 4: Click on Login button
  await formAuthenticationPage.loginButton.click();

  // Step 5: Verify home page appears with message "You logged into a secure area!"
  await expect(page).toHaveURL(/\/secure/);
  await expect(formAuthenticationPage.flash).toContainText('You logged into a secure area!');
});

test('TC02: Form Authentication - Login fail with invalid credentials', async ({ formAuthenticationPage, page }) => {
  // Step 1: Open browser and navigate to /login
  await formAuthenticationPage.goto();

  // Step 2: Fill in username with toms (invalid)
  await formAuthenticationPage.username.fill('toms');

  // Step 3: Fill in password with SuperSecretPassword!
  await formAuthenticationPage.password.fill('SuperSecretPassword!');

  // Step 4: Click on Login button
  await formAuthenticationPage.loginButton.click();

  // Step 5: Verify error flash message appears
  await expect(page).toHaveURL(/\/login/);
  await expect(formAuthenticationPage.flash).toContainText('Your username is invalid!');
});
