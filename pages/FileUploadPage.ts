import { Page, Locator } from '@playwright/test';

export class FileUploadPage {
  readonly page: Page;
  readonly fileInput: Locator;
  readonly uploadButton: Locator;
  readonly uploadedHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    // Ô chọn file không có label riêng; trang có thêm 1 input ẩn của dropzone nên lấy ô đầu tiên
    this.fileInput = page.locator('input[type="file"]').first();
    this.uploadButton = page.getByRole('button', { name: 'Upload' });
    this.uploadedHeading = page.getByRole('heading', { name: 'File Uploaded!' });
  }

  async goto() {
    await this.page.goto('/upload');
  }

  uploadedFile(fileName: string): Locator {
    return this.page.getByText(fileName, { exact: true });
  }
}
