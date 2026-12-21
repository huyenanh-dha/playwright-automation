import { test, expect } from '../fixtures/base.fixture';

test('TC07: Upload a file', async ({ fileUploadPage }) => {
  // Open browser and navigate to https://the-internet.herokuapp.com/upload
  await fileUploadPage.goto();

  // Attach the file test-data/upload-file.txt to the file input
  await fileUploadPage.fileInput.setInputFiles('test-data/upload-file.txt');

  // Click on Upload button
  await fileUploadPage.uploadButton.click();

  // Verify uploaded files list contains "upload-file.txt"
  await expect(fileUploadPage.uploadedFiles).toContainText('upload-file.txt');
});
