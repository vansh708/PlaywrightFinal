import { defineConfig, devices } from '@playwright/test';
import type { MyOptions } from './fixture/advanced/shop';
import { requiredEnv } from './utils/env';

export default defineConfig<MyOptions>({
  timeout: 60_000,
  testDir: './e2e',
  fullyParallel: true,
  workers: process.env.CI ? 2 : 1,
  maxFailures: process.env.CI ? 10 : undefined,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [
    ['html'],
    ['json', { outputFile: 'shard.json' }]
  ],
  use: {
    baseURL: requiredEnv('BASE_URL'),
    trace: 'on-first-retry',
    headless: true,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], currency: 'USD' },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], currency: 'EUR' },
    },
    {
      name: 'webkit',
      testIgnore: '**/07-advanced-annotations/**/*.spec.ts',
      use: { ...devices['Desktop Safari'], currency: 'USD' },
    },
    {
      name: 'mobile-chrome',
      testMatch: '**/07-advanced-annotations/**/*.spec.ts',
      use: { ...devices['Pixel 7'], currency: 'USD' },
    },
  ],
});
