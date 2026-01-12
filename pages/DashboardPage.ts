import { Page } from '@playwright/test';

export class DashboardPage {
  constructor(private page: Page) {}

  automationMenu = this.page.locator('text=Automation');

  async goToAutomation() {
    await this.automationMenu.click();
  }
}
