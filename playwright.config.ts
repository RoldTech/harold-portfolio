import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 30_000,
  fullyParallel: true,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:4173',
    // Set CHROME_PATH to use an installed Chrome/Chromium instead of `npx playwright install chromium`.
    launchOptions: { executablePath: process.env.CHROME_PATH || undefined, args: process.env.CI ? ['--no-sandbox'] : [] },
  },
  webServer: { command: 'node scripts/serve-dist.mjs', url: 'http://localhost:4173', reuseExistingServer: !process.env.CI, timeout: 20_000 },
})
