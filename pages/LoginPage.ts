
import type { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async open(url: string) {
    await this.page.goto(url, { waitUntil: 'networkidle' });
  }

  async signIn(email: string, password: string) {
    await this.page.getByTestId('shop-email').fill(email);
    await this.page.getByTestId('shop-password').fill(password);
    await this.page.getByTestId('shop-signin').click();
  }
}


