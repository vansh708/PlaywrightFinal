import { test, expect } from '@playwright/test';
import { SignupPage } from '../../pages/SignupPage';
import { requiredEnv } from '../../utils/env';

test.describe('Sign up', () => {
    test('Empty form shows all five field errors', async ({ page }) => {
        const signup = new SignupPage(page);
        await signup.navigate();
        await signup.submitButton.click();
        await expect(signup.nameError).toBeVisible();
        await expect(signup.emailError).toBeVisible();
        await expect(signup.passwordError).toBeVisible();
        await expect(signup.confirmError).toBeVisible();
        await expect(signup.termsError).toBeVisible();

    });

    test('Mismatched passwords show an error', async ({ page }) => {
        const signup = new SignupPage(page);
        await signup.navigate();
        await signup.name.fill(requiredEnv('SIGNUP_NAME'));
        await signup.email.fill(requiredEnv('SIGNUP_EMAIL'));
        await signup.password.fill(requiredEnv('SIGNUP_PASSWORD'));
        await signup.confirmPassword.fill(
            requiredEnv('SIGNUP_MISMATCHED_PASSWORD')
        );
        await signup.terms.check();
        await signup.submitButton.click();
        await expect(signup.confirmError).toBeVisible();

        

    });

    test('Valid details and terms show the success message', async ({ page }) => {
        const signup = new SignupPage(page);
        await signup.navigate();
        await signup.name.fill(requiredEnv('SIGNUP_NAME'));
        await signup.email.fill(requiredEnv('SIGNUP_EMAIL'));
        await signup.password.fill(requiredEnv('SIGNUP_PASSWORD'));
        await signup.confirmPassword.fill(requiredEnv('SIGNUP_PASSWORD'));
        await signup.terms.check();
        await signup.submitButton.click();
        await expect(signup.successMessage).toBeVisible();
    });
});
