import type { Locator, Page } from '@playwright/test';

export class AdvancedFixturesPage {
  readonly signupEmail: Locator;
  readonly signupSubmit: Locator;
  readonly signedInAs: Locator;
  readonly storeCurrency: Locator;

  constructor(page: Page) {
    this.signupEmail = page.getByTestId('signup-email');
    this.signupSubmit = page.getByTestId('signup-submit');
    this.signedInAs = page.getByTestId('signed-in-as');
    this.storeCurrency = page.getByTestId('store-currency');
  }
}
