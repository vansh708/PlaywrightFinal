import { test, expect } from '@playwright/test';
import { requiredEnv } from '../../utils/env';
import { EnvLoginPage } from '../../pages/EnvLoginPage';

test.describe('Sign in with environment credentials', () => {
  test('valid credentials show the success message', async ({ page }) => {
    const envLogin = new EnvLoginPage(page);
    await envLogin.navigate();
    await envLogin.signIn(
      requiredEnv('DEMO_EMAIL'),
      requiredEnv('DEMO_PASSWORD')
    );
    await expect(envLogin.successMessage).toBeVisible();
  });

  test('an invalid password shows the error', async ({ page }) => {
    const envLogin = new EnvLoginPage(page);
    await envLogin.navigate();
    await envLogin.signIn(
      requiredEnv('DEMO_EMAIL'),
      requiredEnv('INVALID_DEMO_PASSWORD')
    );
    await expect(envLogin.errorMessage).toBeVisible();
  });
});
