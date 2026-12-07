
import { test, expect } from '@playwright/test';
import { assignmentUrl } from '../../utils/env';

const advancedPracticePage = () =>
  assignmentUrl('/testing/annotations-advanced/lab', 'ASSIGNMENT_TOKEN_annot');

test.describe('Charts', () => {

  test.skip(
    ({ browserName }) => browserName !== 'chromium',
    'Charts need Chromium'
  );

  test.beforeEach(async ({ page }) => {
    await page.goto(advancedPracticePage());
  });

  test('revenue chart shows 6 months', async ({ page }) => {
    await expect(page.getByTestId('chart-bar')).toHaveCount(6);
  });
});

test.describe('Settings', () => {

  test.beforeEach(async ({ page, isMobile }) => {
    test.fixme(isMobile, 'Settings are not on mobile yet');
    await page.goto(advancedPracticePage());
  });

  test('turn on email alerts', async ({ page }) => {
    await page.getByTestId('setting-email').click();
    await expect(page.getByTestId('setting-email')).toBeChecked();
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
    await page.goto(advancedPracticePage());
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

    test.info().annotations.push({
      type: '_runId',
      description: String(Date.now()),
    });

    await expect(page.getByTestId('report-daily')).toBeVisible();
  });

  test('full year report @slow', async ({ page }) => {
    await expect(page.getByTestId('report-year')).toBeVisible();
  });

  test.skip('export to PDF', async ({ page }) => {
    await page.getByTestId('report-export').click();
  });
});


test('Open advanced annotations practice page', async ({ page }) => {
  await page.goto(advancedPracticePage());
  await expect(page).toHaveURL(/annotations-advanced\/lab/);
});
