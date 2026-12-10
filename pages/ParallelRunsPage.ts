import type { Locator, Page } from '@playwright/test';
import { openTrackedAssignment } from '../utils/assignment';
import type { ReportPeriod } from '../fixture/testData';

export class ParallelRunsPage {
  readonly checkoutCart: Locator;
  readonly checkoutPay: Locator;
  readonly checkoutPayment: Locator;
  readonly checkoutConfirmation: Locator;
  readonly orderId: Locator;
  readonly createOrder: Locator;
  readonly orderResult: Locator;

  constructor(private page: Page) {
    this.checkoutCart = page.getByTestId('checkout-cart');
    this.checkoutPay = page.getByTestId('checkout-pay');
    this.checkoutPayment = page.getByTestId('checkout-payment');
    this.checkoutConfirmation = page.getByTestId('checkout-confirm');
    this.orderId = page.getByTestId('order-id');
    this.createOrder = page.getByTestId('order-create');
    this.orderResult = page.getByTestId('order-result');
  }

  async navigate() {
    await openTrackedAssignment(
      this.page,
      '/testing/parallel-runs/lab',
      'PARALLEL_RUNS_ASSIGNMENT_TOKEN'
    );
  }

  reportGenerateButton(period: ReportPeriod): Locator {
    return this.page.getByTestId(`report-${period}-generate`);
  }

  reportStatus(period: ReportPeriod): Locator {
    return this.page.getByTestId(`report-${period}-status`);
  }
}
