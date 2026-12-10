
import { test, expect } from '@playwright/test';
import { PracticePage } from '../../pages/practice-page';
test.describe('annotations practice page', { tag: '@practice' }, () => {

  test.beforeEach(async ({ page }) => {
    await new PracticePage(page).navigate();
  });
  test('SAVE10 takes 10% off', {
    tag: '@smoke',
    annotation: {
      type: 'issue',
      description: 'SAVE10 gives 20% off',
    },
  }, async ({ page }) => {
    const practice = new PracticePage(page);

    test.fail();

    await practice.couponInput.fill('SAVE10');
    await practice.couponApply.click();

    await expect(practice.orderTotal).toHaveText('$72.00');
  });

  test('export CSV', {
    tag: '@regression',
  }, async ({ page }) => {
    const practice = new PracticePage(page);

    test.slow();

    await practice.exportButton.click();

    await expect(practice.exportStatus)
      .toHaveText('Export ready', { timeout: 45_000 });
  });

  test.fixme('dark-mode export', {
    tag: '@regression',
  }, async ({ page }) => {
   
  });

  test('copy link', {
    tag: '@smoke',
  }, async ({ page, browserName }) => {
    const practice = new PracticePage(page);

    test.skip(
      browserName === 'webkit',
      'Clipboard is not supported on WebKit'
    );

    test.info().annotations.push({
      type: 'browser',
      description: browserName,
    });

    await practice.copyLink.click();

    await expect(practice.copyStatus)
      .toHaveText('Link copied');
  });

});
