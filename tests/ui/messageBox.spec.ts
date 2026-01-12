import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { AutomationPage } from '../../pages/AutomationPage';

test('Create Message Box Task Bot', async ({ page }) => {
  const login = new LoginPage(page);
  const automation = new AutomationPage(page);

  await page.goto('https://app-url');
  await login.login('username', 'password');

  await automation.goToAutomation();
  await automation.createTaskBot();

  // Mandatory fields
  await page.fill('#taskName', 'MessageBoxTask');
  await page.click('button:has-text("Create")');

  // Action panel
  const messageBox = page.locator('text=Message Box');
  await expect(messageBox).toBeVisible();
  await messageBox.dblclick();

  // Right panel assertions
  await expect(page.locator('text=Title')).toBeVisible();
  await expect(page.locator('text=Message')).toBeVisible();

  await page.fill('#messageTitle', 'Test Title');
  await page.fill('#messageBody', 'Hello Automation');

  await page.click('button:has-text("Save")');

  // Confirmation
  await expect(page.locator('text=Saved successfully')).toBeVisible();
});
