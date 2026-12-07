import type { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly confirmation: Locator;

  constructor(private page: Page) {
    this.confirmation = this.page.getByRole('heading', {
      name: 'Order placed',
      exact: true,
    });
  }

  async placeOrder() {
    await this.page
      .getByRole('button', { name: 'Place order', exact: true })
      .click();
  }
}