import type { Page } from '@playwright/test';
import { assignmentUrl } from './env';

export async function openTrackedAssignment(
  page: Page,
  path: string,
  tokenName: string
) {
  await page.goto(assignmentUrl(path, tokenName), {
    waitUntil: 'domcontentloaded',
  });
  await page
    .getByRole('status')
    .filter({ hasText: 'Automation detected' })
    .waitFor({ state: 'visible' });
}
