import { test, expect } from '../fixtures/base.fixture';

test('TC07: Upload a file', async ({ uploadPage }) => {
  // Open browser and navigate to https://the-internet.herokuapp.com/upload
  await uploadPage.goto();

  // Attach the file test-data/upload-file.txt to the file input
  await uploadPage.fileInput.setInputFiles('test-data/upload-file.txt');

  // Click on Upload button
  await uploadPage.uploadButton.click();

  // Verify uploaded files list contains "upload-file.txt"
  await expect(uploadPage.uploadedFiles).toContainText('upload-file.txt');
});
