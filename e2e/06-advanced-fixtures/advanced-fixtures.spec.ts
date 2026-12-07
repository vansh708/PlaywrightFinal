import { test, expect } from '../../fixture/advanced';

test('uses a worker-scoped account', async ({ page, account }) => {
  await page.getByTestId('signup-email').fill(account.email);
  await page.getByTestId('signup-submit').click();

  await expect(page.getByTestId('signed-in-as')).toHaveText(account.email);
});

test('prices use the configured project currency', async ({ page, currency }) => {
  await expect(page.getByTestId('store-currency')).toHaveText(currency);
});
