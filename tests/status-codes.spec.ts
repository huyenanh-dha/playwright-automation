import { test, expect } from '../fixtures/test-fixtures';

test('TC06: Hyperlink - Status codes navigation', async ({ statusCodesPage }) => {
  await statusCodesPage.goto();

  for (const code of [200, 301, 404, 500]) {
    await statusCodesPage.clickCode(code);
    await expect(statusCodesPage.content).toContainText(`This page returned a ${code} status code`);
    await statusCodesPage.hereLink.click();   // quay lại danh sách
  }
});
