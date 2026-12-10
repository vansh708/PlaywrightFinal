import { expect, test } from '@playwright/test';
import { reportPeriods } from '../fixture/testData';
import { ParallelRunsPage } from '../pages/ParallelRunsPage';

test.describe('Parallel report generation', () => {
  test.describe.configure({ mode: 'parallel' });

  for (const period of reportPeriods) {
    test(`${period} report`, async ({ page }) => {
      const parallelRunsPage = new ParallelRunsPage(page);
      await parallelRunsPage.navigate();
      await parallelRunsPage.reportGenerateButton(period).click();

      await expect(parallelRunsPage.reportStatus(period)).toHaveText('Ready');
    });
  }
});

test.describe('Serial checkout', () => {
  test.describe.configure({ mode: 'serial' });

  test('cart is ready', async ({ page }) => {
    const parallelRunsPage = new ParallelRunsPage(page);
    await parallelRunsPage.navigate();
    await expect(parallelRunsPage.checkoutCart).toHaveText('Ready');
  });

  test('broken payment step fails', async ({ page }) => {
    const parallelRunsPage = new ParallelRunsPage(page);
    await parallelRunsPage.navigate();
    await parallelRunsPage.checkoutPay.click();

    await expect(parallelRunsPage.checkoutPayment).toHaveText('Payment approved');
  });

  test('confirmation remains pending after payment failure', async ({ page }) => {
    const parallelRunsPage = new ParallelRunsPage(page);
    await parallelRunsPage.navigate();
    await expect(parallelRunsPage.checkoutConfirmation).toHaveText('Waiting');
  });
});

