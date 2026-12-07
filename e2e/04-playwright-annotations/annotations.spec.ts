
import { test, expect } from '@playwright/test';
import { practicePage } from '../../pages/practice-page';

test.describe('annotations practice page', { tag: '@practice' }, () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(practicePage());
  });
  test('SAVE10 takes 10% off', {
    tag: '@smoke',
    annotation: {
      type: 'issue',
      description: 'SAVE10 gives 20% off',
    },
  }, async ({ page }) => {

    test.fail();

    await page.getByTestId('coupon-input').fill('SAVE10');
    await page.getByTestId('coupon-apply').click();

    await expect(page.getByTestId('order-total')).toHaveText('$72.00');
  });

  test('export CSV', {
    tag: '@regression',
  }, async ({ page }) => {

    test.slow();

    await page.getByTestId('export-button').click();

    await expect(page.getByTestId('export-status'))
      .toHaveText('Export ready', { timeout: 45_000 });
  });

  // 3. Unfinished dark-mode export
  test.fixme('dark-mode export', {
    tag: '@regression',
  }, async ({ page }) => {
   
  });

  test('copy link', {
    tag: '@smoke',
  }, async ({ page, browserName }) => {

    test.skip(
      browserName === 'webkit',
      'Clipboard is not supported on WebKit'
    );

    test.info().annotations.push({
      type: 'browser',
      description: browserName,
    });

    await page.getByTestId('copy-link').click();

    await expect(page.getByTestId('copy-status'))
      .toHaveText('Link copied');
  });

});
