import { Page, expect } from '@playwright/test';

export class FormBuilderPage {
  constructor(private page: Page) {}

  formNameInput = this.page.locator('#formName');
  createBtn = this.page.locator('button:has-text("Create")');
  canvas = this.page.locator('#canvas');
  saveBtn = this.page.locator('button:has-text("Save")');

  async createForm(name: string) {
    await this.formNameInput.fill(name);
    await this.createBtn.click();
  }

  async addTextbox() {
    await this.page.dragAndDrop('text=Textbox', '#canvas');
    await expect(this.page.locator('text=Textbox Settings')).toBeVisible();
  }

  async addFileUpload(filePath: string) {
    await this.page.dragAndDrop('text=Select File', '#canvas');
    await this.page.setInputFiles('input[type="file"]', filePath);
  }

  async saveForm() {
    await this.saveBtn.click();
  }
}
