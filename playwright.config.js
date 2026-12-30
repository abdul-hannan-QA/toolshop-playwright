// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  // Every test is independent, so tests may run at the same time.
  fullyParallel: true,
  // The site is public and shared, so keep the load low.
  workers: 2,
  // Retry a failed test once. The trace below is recorded on that retry.
  retries: 1,
  // On CI, fail the run if someone left test.only in the code.
  forbidOnly: !!process.env.CI,

  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    // Lets tests write page.goto('/') instead of the full URL.
    baseURL: 'https://practicesoftwaretesting.com',
    // Toolshop uses data-test="..." instead of the default data-testid="...".
    testIdAttribute: 'data-test',
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },

  projects: [
    // API tests need no browser, only a different base URL.
    {
      name: 'api',
      testDir: './tests/api',
      use: {
        baseURL: 'https://api.practicesoftwaretesting.com',
        extraHTTPHeaders: { Accept: 'application/json' },
      },
    },
    // UI tests run in all three browser engines. WebKit is the engine of Safari.
    { name: 'chromium', testDir: './tests/ui', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', testDir: './tests/ui', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', testDir: './tests/ui', use: { ...devices['Desktop Safari'] } },
  ],
});
