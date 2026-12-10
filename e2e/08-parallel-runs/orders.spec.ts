import { test, expect } from '@playwright/test';
import { ParallelRunsPage } from '../../pages/ParallelRunsPage';
import { createOrderId } from '../../fixture/testData';

test('create an order', async ({ page }, testInfo) => {
  const id = createOrderId(testInfo);
  const parallelRunsPage = new ParallelRunsPage(page);

  testInfo.annotations.push({
    type: 'order',
    description: id,
  });

  await parallelRunsPage.navigate();

  await parallelRunsPage.orderId.fill(id);
  await parallelRunsPage.createOrder.click();

  await expect(parallelRunsPage.orderResult)
    .toHaveText(`Order ${id} created`);
});

test('create another order', async ({ page }, testInfo) => {
  const id = createOrderId(testInfo);
  const parallelRunsPage = new ParallelRunsPage(page);

  testInfo.annotations.push({
    type: 'order',
    description: id,
  });

  await parallelRunsPage.navigate();

  await parallelRunsPage.orderId.fill(id);
  await parallelRunsPage.createOrder.click();

  await expect(parallelRunsPage.orderResult)
    .toHaveText(`Order ${id} created`);
});