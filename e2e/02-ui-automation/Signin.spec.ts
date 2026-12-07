
import { test, expect } from '@playwright/test';
import { SigninPage } from '../../pages/SigninPage';
import { requiredEnv } from '../../utils/env';

test('Valid login', async ({ page }) => {

    const signin = new SigninPage(page);

    await signin.navigate();

    await signin.email.fill(requiredEnv('DEMO_EMAIL'));
    await signin.password.fill(requiredEnv('DEMO_PASSWORD'));

    await signin.togglePassword.click();
    await signin.rememberMe.check();

    await signin.submitButton.click();

    await expect(signin.successMessage).toBeVisible();

});

test('Invalid login', async ({ page }) => {

    const signin = new SigninPage(page);

    await signin.navigate();

    await signin.email.fill(requiredEnv('DEMO_EMAIL'));
    await signin.password.fill(requiredEnv('INVALID_DEMO_PASSWORD'));

    await signin.submitButton.click();

    await expect(signin.errorMessage).toBeVisible();

});
