
import { test, expect } from '@playwright/test';
import { AdvancedAnnotationsPage } from '../../pages/AdvancedAnnotationsPage';

test.describe('Charts', () => {

  test.skip(
    ({ browserName, isMobile }) => browserName !== 'chromium' || isMobile,
    'Charts need desktop Chromium'
  );

  test.beforeEach(async ({ page }) => {
    await new AdvancedAnnotationsPage(page).navigate();
  });

  test('revenue chart shows 6 months', async ({ page }) => {
    const advancedPage = new AdvancedAnnotationsPage(page);
    await expect(advancedPage.chartBars).toHaveCount(6);
  });
});

test.describe('Settings', () => {

  test.beforeEach(async ({ page, isMobile }) => {
    test.fixme(isMobile, 'Settings are not on mobile yet');
    await new AdvancedAnnotationsPage(page).navigate();
  });

  test('turn on email alerts', async ({ page }) => {
    const advancedPage = new AdvancedAnnotationsPage(page);
    await advancedPage.emailSetting.click();
    await expect(advancedPage.emailSetting).toBeChecked();
  });
});

// 3. Reports: Annotated describe group
test.describe('Reports', {
  annotation: {
    type: 'category',
    description: 'report',
  },
}, () => {

  test.beforeEach(async ({ page }) => {
    await new AdvancedAnnotationsPage(page).navigate();
  });

  // 4. Test with multiple annotations and hidden annotation
  test('daily summary @fast', {
    annotation: [
      {
        type: 'issue',
        description: 'https://github.com/you/app/issues/58',
      },
      {
        type: 'owner',
        description: 'reports team',
      },
    ],
  }, async ({ page }) => {
    const advancedPage = new AdvancedAnnotationsPage(page);

    test.info().annotations.push({
      type: '_runId',
      description: String(Date.now()),
    });

    await expect(advancedPage.dailyReport).toBeVisible();
  });

  test('weekly report @slow', async ({ page }) => {
    const advancedPage = new AdvancedAnnotationsPage(page);
    await expect(advancedPage.weeklyReport).toBeVisible();
  });

  test('full year report @slow', async ({ page }) => {
    const advancedPage = new AdvancedAnnotationsPage(page);
    await expect(advancedPage.yearlyReport).toBeVisible();
  });

  test.skip('export to PDF', async ({ page }) => {
    const advancedPage = new AdvancedAnnotationsPage(page);
    await advancedPage.exportReport.click();
  });
});


test('Open advanced annotations practice page', async ({ page }) => {
  await new AdvancedAnnotationsPage(page).navigate();
  await expect(page).toHaveURL(/annotations-advanced\/lab/);
});
