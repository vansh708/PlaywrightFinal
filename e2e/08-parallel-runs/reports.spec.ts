import { test, expect } from '@playwright/test';
import { ParallelRunsPage } from '../../pages/ParallelRunsPage';
import { reportPeriods } from '../../fixture/testData';

test.describe('Parallel reports', () => {
  test.describe.configure({ mode: 'parallel' });

  for (const period of reportPeriods) {
    test(`${period} report`, async ({ page }) => {
      const parallelRunsPage = new ParallelRunsPage(page);
      await parallelRunsPage.navigate();

      await parallelRunsPage.reportGenerateButton(period).click();

      await expect(
        parallelRunsPage.reportStatus(period)
      ).toHaveText('Ready');
    });
  }
});