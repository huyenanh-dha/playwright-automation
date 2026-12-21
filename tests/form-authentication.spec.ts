import { test, expect } from '../fixtures/base.fixture';

test('TC01: Form Authentication - Login successful with valid credentials', async ({ formAuthenticationPage, page }) => {
  // Open browser and navigate to https://the-internet.herokuapp.com/login
  await formAuthenticationPage.goto();

  // Fill in username with tomsmith
  await formAuthenticationPage.username.fill('tomsmith');

  // Fill in password with SuperSecretPassword!
  await formAuthenticationPage.password.fill('SuperSecretPassword!');

  // Click on Login button
  await formAuthenticationPage.loginButton.click();

  // Verify home page appears with message "You logged into a secure area!"
  await expect(page).toHaveURL(/\/secure/);
  await expect(formAuthenticationPage.flash).toContainText('You logged into a secure area!');
});

test('TC02: Form Authentication - Login fail with invalid credentials', async ({ formAuthenticationPage, page }) => {
  // Open browser and navigate to https://the-internet.herokuapp.com/login
  await formAuthenticationPage.goto();

  // Fill in username with toms (invalid)
  await formAuthenticationPage.username.fill('toms');

  // Fill in password with SuperSecretPassword!
  await formAuthenticationPage.password.fill('SuperSecretPassword!');

  // Click on Login button
  await formAuthenticationPage.loginButton.click();

  // Verify error flash message appears
  await expect(page).toHaveURL(/\/login/);
  await expect(formAuthenticationPage.flash).toContainText('Your username is invalid!');
});
