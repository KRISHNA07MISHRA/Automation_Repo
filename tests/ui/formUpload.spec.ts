test('Form with Textbox and File Upload', async ({ page }) => {
  await page.goto('https://app-url');

  // Login skipped for brevity (reuse LoginPage)

  await page.click('text=Automation');
  await page.click('button:has-text("Create")');
  await page.click('text=Form');

  await page.fill('#formName', 'UploadForm');
  await page.click('button:has-text("Create")');

  // Drag & Drop
  await page.dragAndDrop('text=Textbox', '#canvas');
  await page.dragAndDrop('text=Select File', '#canvas');

  // UI interaction checks
  await expect(page.locator('text=Textbox Settings')).toBeVisible();
  await expect(page.locator('text=File Upload Settings')).toBeVisible();

  // Input text
  await page.fill('input[type="text"]', 'Test Input');

  // File upload
  await page.setInputFiles(
    'input[type="file"]',
    'uploads/sample.pdf'
  );

  await page.click('button:has-text("Save")');

  await expect(page.locator('text=Form saved')).toBeVisible();
});
