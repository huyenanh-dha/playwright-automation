import { test, expect } from '../fixtures/base.fixture';

test('TC07: Upload a file', async ({ fileUploadPage }) => {
  // Step 1: Open browser and navigate to /upload
  // Step 2: Attach the file test-data/upload-file.txt to the file input
  // Step 3: Click on Upload button
  // Step 4: Verify uploaded files list contains "upload-file.txt"

  await fileUploadPage.goto();
  await fileUploadPage.fileInput.setInputFiles('test-data/upload-file.txt');
  await fileUploadPage.uploadButton.click();
  await expect(fileUploadPage.uploadedFiles).toContainText('upload-file.txt');
});
