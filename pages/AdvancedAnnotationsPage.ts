import type { Locator, Page } from '@playwright/test';
import { openTrackedAssignment } from '../utils/assignment';

export class AdvancedAnnotationsPage {
  readonly chartBars: Locator;
  readonly emailSetting: Locator;
  readonly dailyReport: Locator;
  readonly weeklyReport: Locator;
  readonly yearlyReport: Locator;
  readonly exportReport: Locator;

  constructor(private page: Page) {
    this.chartBars = page.getByTestId('chart-bar');
    this.emailSetting = page.getByTestId('setting-email');
    this.dailyReport = page.getByTestId('report-daily');
    this.weeklyReport = page.getByTestId('report-weekly');
    this.yearlyReport = page.getByTestId('report-year');
    this.exportReport = page.getByTestId('report-export');
  }

  async navigate() {
    await openTrackedAssignment(
      this.page,
      '/testing/annotations-advanced/lab',
      'ASSIGNMENT_TOKEN_ANNOT'
    );
  }
}
