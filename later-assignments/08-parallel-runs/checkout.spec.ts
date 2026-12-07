import { test, expect } from '@playwright/test';
import { requiredUrl } from '../../utils/env';

test.describe('Checkout', () => {
  test.describe.configure({ mode: 'serial' });

  test('cart is ready', async ({ page }) => {
    await page.goto(requiredUrl('PARALLEL_RUNS_URL'));

    await expect(page.getByTestId('checkout-cart'))
      .toHaveText('Ready');
  });

  test('payment reports service unavailable', async ({ page }) => {
    await page.goto(requiredUrl('PARALLEL_RUNS_URL'));

    await page.getByTestId('checkout-pay').click();

    await expect(page.getByTestId('checkout-payment'))
      .toHaveText('Service unavailable');
  });

  test('confirmation stays pending after payment fails', async ({ page }) => {
    await page.goto(requiredUrl('PARALLEL_RUNS_URL'));

    await expect(page.getByTestId('checkout-confirm'))
      .toHaveText('Waiting');
  });
});