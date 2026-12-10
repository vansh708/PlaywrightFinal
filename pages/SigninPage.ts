
import { Page, Locator } from '@playwright/test';
import { requiredUrl } from '../utils/env';

export class SigninPage {

    private page: Page;

    email: Locator;
    password: Locator;
    togglePassword: Locator;
    rememberMe: Locator;
    submitButton: Locator;
    successMessage: Locator;
    errorMessage: Locator;

    constructor(page: Page) {

        this.page = page;

        this.email = this.page.getByTestId('login-email');
        this.password = this.page.getByTestId('login-password');
        this.togglePassword = this.page.getByTestId('login-toggle-password');
        this.rememberMe = this.page.getByTestId('login-remember');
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
}

