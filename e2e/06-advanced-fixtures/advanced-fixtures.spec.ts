import { test, expect } from '../../fixture/advanced';
import { AdvancedFixturesPage } from '../../pages/AdvancedFixturesPage';

test('uses a worker-scoped account', async ({ page, account }) => {
  const advancedFixturesPage = new AdvancedFixturesPage(page);
  await advancedFixturesPage.signupEmail.fill(account.email);
  await advancedFixturesPage.signupSubmit.click();

  await expect(advancedFixturesPage.signedInAs).toHaveText(account.email);
});

test('prices use the configured project currency', async ({ page, currency }) => {
  const advancedFixturesPage = new AdvancedFixturesPage(page);
  await expect(advancedFixturesPage.storeCurrency).toHaveText(currency);
});
