import { defineConfig } from '@playwright/test';
import baseConfig from './playwright.config';

export default defineConfig({
  ...baseConfig,
  testDir: './report-tests',
  workers: 2,
  maxFailures: 1,
  projects: baseConfig.projects?.filter(project => project.name === 'chromium'),
  reporter: [['json', { outputFile: 'stop.json' }]],
});
