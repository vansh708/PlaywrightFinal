import type { Page, Locator } from '@playwright/test';
import { requiredUrl } from '../utils/env';

export class EnvLoginPage {
  readonly email: Locator;
  readonly password: Locator;
  readonly submitButton: Locator;
  readonly successMessage: Locator;
  readonly errorMessage: Locator;

  constructor(private page: Page) {
    this.email = this.page.getByTestId('login-email');
    this.password = this.page.getByTestId('login-password');
    this.submitButton = this.page.getByTestId('login-submit');
    this.successMessage = this.page.getByTestId('login-success');
    this.errorMessage = this.page.getByTestId('login-error');
  }

  async navigate() {
    await this.page.goto(
      requiredUrl('UI_LOGIN_URL'),
      { waitUntil: 'networkidle' }
    );
  }

  async signIn(email: string, password: string) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submitButton.click();
  }
}
