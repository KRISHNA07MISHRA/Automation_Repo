import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 60 * 1000,
  retries: 0,
  reporter: [['html', { open: 'never' }]],
  use: {
    browserName: 'chromium',
    headless: true,
    baseURL: 'https://your-app-url.com',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  }
});
