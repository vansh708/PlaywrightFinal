import { test, expect } from '@playwright/test';
import { PlaywrightDocsPage } from '../../pages/PlaywrightDocsPage';


test('get started link', async ({ page }) => {
  const docs = new PlaywrightDocsPage(page);
  await docs.navigate();
  await docs.getStartedLink.click();
  await expect(docs.installationHeading).toBeVisible();
});
