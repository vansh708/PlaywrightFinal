import { test, expect } from '@playwright/test';
import { requiredUrl } from '../../utils/env';

test.describe('Parallel reports', () => {
  test.describe.configure({ mode: 'parallel' });

  for (const name of ['daily', 'weekly', 'monthly', 'yearly']) {
    test(`${name} report`, async ({ page }) => {
      await page.goto(requiredUrl('PARALLEL_RUNS_URL'));

      await page.getByTestId(`report-${name}-generate`).click();

      await expect(
        page.getByTestId(`report-${name}-status`)
      ).toHaveText('Ready');
    });
  }
});