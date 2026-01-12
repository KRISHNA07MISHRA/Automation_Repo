export class AutomationPage {
  constructor(private page: Page) {}

  automationMenu = this.page.locator('text=Automation');
  createDropdown = this.page.locator('button:has-text("Create")');
  taskBotOption = this.page.locator('text=Task Bot');
  formOption = this.page.locator('text=Form');

  async goToAutomation() {
    await this.automationMenu.click();
  }

  async createTaskBot() {
    await this.createDropdown.click();
    await this.taskBotOption.click();
  }

  async createForm() {
    await this.createDropdown.click();
    await this.formOption.click();
  }
}
