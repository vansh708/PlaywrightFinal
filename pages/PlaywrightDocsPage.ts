import type { Page, Locator } from '@playwright/test';

export class PlaywrightDocsPage {
  readonly getStartedLink: Locator;
  readonly installationHeading: Locator;

  constructor(private page: Page) {
    this.getStartedLink = this.page.getByRole('link', { name: 'Get started' });
    this.installationHeading = this.page.getByRole('heading', {
      name: 'Installation',
    });
  }

  async navigate() {
    await this.page.goto('https://playwright.dev/');
  }
}
