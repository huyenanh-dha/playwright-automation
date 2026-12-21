import { test, expect } from '../fixtures/base.fixture';

test('TC06: Hyperlink - Status codes navigation', async ({ statusCodesPage }) => {
  // Open browser and navigate to https://the-internet.herokuapp.com/status_codes
  await statusCodesPage.goto();

  // Lần lượt kiểm tra 200, 301, 404, 500
  for (const code of [200, 301, 404, 500]) {
    // Click on the status code link
    await statusCodesPage.clickCode(code);

    // Verify the status code page appears
    await expect(statusCodesPage.content).toContainText(`This page returned a ${code} status code`);

    // Click on "here" to go back
    await statusCodesPage.hereLink.click();
  }
});
