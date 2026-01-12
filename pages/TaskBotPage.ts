import { Page, expect } from '@playwright/test';

export class TaskBotPage {
  constructor(private page: Page) {}

  taskNameInput = this.page.locator('#taskName');
  createBtn = this.page.locator('button:has-text("Create")');
  messageBoxAction = this.page.locator('text=Message Box');
  saveBtn = this.page.locator('button:has-text("Save")');

  async createTask(name: string) {
    await this.taskNameInput.fill(name);
    await this.createBtn.click();
  }

  async addMessageBox(title: string, message: string) {
    await expect(this.messageBoxAction).toBeVisible();
    await this.messageBoxAction.dblclick();

    await this.page.fill('#messageTitle', title);
    await this.page.fill('#messageBody', message);
  }

  async save() {
    await this.saveBtn.click();
  }
}
