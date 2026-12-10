import { test as base } from '@playwright/test';
import { assignmentUrl } from '../../utils/env';

export type MyOptions = {
  currency: string;
};

type ShopFixtures = {
  saveLogs: void;
};

type WorkerFixtures = {
  forEachWorker: void;
};

export const shopTest = base.extend<
  MyOptions & ShopFixtures,
  WorkerFixtures
>({
  currency: ['USD', { option: true }],

  saveLogs: [
    async ({ page }, use, testInfo) => {
      const logs: string[] = [];

      page.on('console', (message) => {
        logs.push(`[${message.type()}] ${message.text()}`);
      });

      await use();

      await testInfo.attach('console', {
        body: logs.join('\n'),
        contentType: 'text/plain',
      });
    },
    { auto: true, box: true },
  ],

  page: async ({ page, currency }, use, testInfo) => {
    testInfo.annotations.push({
      type: 'currency',
      description: currency,
    });

    const url = new URL(
      assignmentUrl('/testing/fixtures-advanced/lab', 'FIXTURE_ASSIGNMENT_TOKEN')
    );
    url.searchParams.set('currency', currency);
    await page.goto(url.toString(), { waitUntil: 'networkidle' });

    await use(page);
  },

  


  forEachWorker: [
    async ({}, use) => {
      console.log('Worker setup started');

      await use();

      console.log('Worker teardown completed');
    },
    {
      scope: 'worker',
      auto: true,
      title: 'worker setup',
    },
  ],
});