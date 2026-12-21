import { test, expect } from '../fixtures/base.fixture';

test('TC06: Hyperlink - Status codes navigation', async ({ statusCodesPage }) => {
  // Step 1: Open browser and navigate to /status_codes
  // Step 2: Click on "200", verify "200 status code" page appears, click on "here"
  // Step 3: Click on "301", verify "301 status code" page appears, click on "here"
  // Step 4: Click on "404", verify "404 status code" page appears, click on "here"
  // Step 5: Click on "500", verify "500 status code" page appears, click on "here"

  await statusCodesPage.goto();

  for (const code of [200, 301, 404, 500]) {
    await statusCodesPage.clickCode(code);
    await expect(statusCodesPage.content).toContainText(`This page returned a ${code} status code`);
    await statusCodesPage.hereLink.click();
  }
});
