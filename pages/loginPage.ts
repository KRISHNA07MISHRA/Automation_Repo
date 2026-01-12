import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  username = this.page.locator('#username');
  password = this.page.locator('#password');
  loginBtn = this.page.locator('button[type="submit"]');

  async login(user: string, pass: string) {
    await expect(this.username).toBeVisible();
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginBtn.click();
  }
}
