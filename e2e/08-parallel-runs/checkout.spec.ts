import { test, expect } from '@playwright/test';
import { ParallelRunsPage } from '../../pages/ParallelRunsPage';

test.describe('Checkout', () => {
  test.describe.configure({ mode: 'serial' });

  test('cart is ready', async ({ page }) => {
    const parallelRunsPage = new ParallelRunsPage(page);
    await parallelRunsPage.navigate();

    await expect(parallelRunsPage.checkoutCart)
      .toHaveText('Ready');
  });

  test('payment reports service unavailable', async ({ page }) => {
    const parallelRunsPage = new ParallelRunsPage(page);
    await parallelRunsPage.navigate();

    await parallelRunsPage.checkoutPay.click();

    await expect(parallelRunsPage.checkoutPayment)
      .toHaveText('Service unavailable');
  });

  test('confirmation stays pending after payment fails', async ({ page }) => {
    const parallelRunsPage = new ParallelRunsPage(page);
    await parallelRunsPage.navigate();

    await expect(parallelRunsPage.checkoutConfirmation)
      .toHaveText('Waiting');
  });
});