import { test, expect } from '../fixtures/test-fixtures';

test('TC07: Upload a file', async ({ uploadPage }) => {
  await uploadPage.goto();
  await uploadPage.fileInput.setInputFiles('download/UploadFile.txt');
  await uploadPage.uploadButton.click();

  await expect(uploadPage.uploadedFiles).toContainText('UploadFile.txt');
});
