

import type { Page } from '@playwright/test';

export class ProductsPage {
  constructor(private page: Page) {}

  async add(productName: string) {
    const productNames: Record<string, string> = {
      'product-mug': 'Bug Hunter Mug',
      'product-notebook': 'Testing Notebook',
    };

    const displayName = productNames[productName] ?? productName;

    await this.page
      .getByRole('listitem')
      .filter({ hasText: displayName })
      .getByRole('button', { name: 'Add' })
      .click();
  }

  async openCart() {
    await this.page.getByRole('button', { name: /^Cart/ }).click();
  }
}