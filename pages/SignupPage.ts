import type { Page, Locator } from '@playwright/test';
import { requiredUrl } from '../utils/env';

export class SignupPage {
  readonly name: Locator;
  readonly email: Locator;
  readonly password: Locator;
  readonly confirmPassword: Locator;
  readonly terms: Locator;
  readonly submitButton: Locator;
  readonly nameError: Locator;
  readonly emailError: Locator;
  readonly passwordError: Locator;
  readonly confirmError: Locator;
  readonly termsError: Locator;
  readonly successMessage: Locator;

  constructor(private page: Page) {
    this.name = this.page.getByTestId('signup-name');
    this.email = this.page.getByTestId('signup-email');
    this.password = this.page.getByTestId('signup-password');
    this.confirmPassword = this.page.getByTestId('signup-confirm');
    this.terms = this.page.getByTestId('signup-terms');
    this.submitButton = this.page.getByTestId('signup-submit');
    this.nameError = this.page.getByTestId('signup-error-name');
    this.emailError = this.page.getByTestId('signup-error-email');
    this.passwordError = this.page.getByTestId('signup-error-password');
    this.confirmError = this.page.getByTestId('signup-error-confirm');
    this.termsError = this.page.getByTestId('signup-error-terms');
    this.successMessage = this.page.getByTestId('signup-success');
  }

  async navigate() {
    await this.page.goto(
      requiredUrl('UI_SIGNUP_URL'),
      { waitUntil: 'networkidle' }
    );
  }
}
