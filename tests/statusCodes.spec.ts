import { test, expect } from '../fixtures/base.fixture';

test('TC06: Hyperlink - Status codes navigation', async ({ statusCodesPage }) => {
  // Step 1: Open browser and navigate to /status_codes
  await statusCodesPage.goto();

  // Step 2: Click on "200"
  await statusCodesPage.clickCode(200);

  // Step 3: Verify "200 status code" page appears
  await expect(statusCodesPage.content).toContainText('This page returned a 200 status code');

  // Step 4: Click on "here"
  await statusCodesPage.hereLink.click();

  // Step 5: Click on "301"
  await statusCodesPage.clickCode(301);

  // Step 6: Verify "301 status code" page appears
  await expect(statusCodesPage.content).toContainText('This page returned a 301 status code');

  // Step 7: Click on "here"
  await statusCodesPage.hereLink.click();

  // Step 8: Click on "404"
  await statusCodesPage.clickCode(404);

  // Step 9: Verify "404 status code" page appears
  await expect(statusCodesPage.content).toContainText('This page returned a 404 status code');

  // Step 10: Click on "here"
  await statusCodesPage.hereLink.click();

  // Step 11: Click on "500"
  await statusCodesPage.clickCode(500);

  // Step 12: Verify "500 status code" page appears
  await expect(statusCodesPage.content).toContainText('This page returned a 500 status code');

  // Step 13: Click on "here"
  await statusCodesPage.hereLink.click();
});
