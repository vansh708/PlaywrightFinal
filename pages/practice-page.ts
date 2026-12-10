import { assignmentUrl } from '../utils/env';
import type { Locator, Page } from '@playwright/test';

export const practicePage = () =>
  assignmentUrl('/testing/annotations/lab', 'ASSIGNMENT_TOKEN');

export class PracticePage {
  readonly couponInput: Locator;
  readonly couponApply: Locator;
  readonly orderTotal: Locator;
  readonly exportStatus: Locator;
  readonly exportButton: Locator;
  readonly copyLink: Locator;
  readonly copyStatus: Locator;

  constructor(private page: Page) {
    this.couponInput = this.page.getByTestId('coupon-input');
    this.couponApply = this.page.getByTestId('coupon-apply');
    this.orderTotal = this.page.getByTestId('order-total');
    this.exportStatus = this.page.getByTestId('export-status');
    this.exportButton = this.page.getByTestId('export-button');
    this.copyLink = this.page.getByTestId('copy-link');
    this.copyStatus = this.page.getByTestId('copy-status');
  }

  async navigate() {
    await this.page.goto(practicePage());
  }
}