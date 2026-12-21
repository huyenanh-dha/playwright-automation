import { test, expect } from '../fixtures/base.fixture';

test('TC07: Upload a file', async ({ fileUploadPage }) => {
  // Step 1: Open browser and navigate to /upload
  await fileUploadPage.goto();

  // Step 2: Attach the file test-data/uploadFile.txt to the file input
  await fileUploadPage.fileInput.setInputFiles('test-data/uploadFile.txt');

  // Step 3: Click on Upload button
  await fileUploadPage.uploadButton.click();

  // Step 4: Verify uploaded files list contains "uploadFile.txt"
  await expect(fileUploadPage.uploadedHeading).toBeVisible();
  await expect(fileUploadPage.uploadedFile('uploadFile.txt')).toBeVisible();
});
