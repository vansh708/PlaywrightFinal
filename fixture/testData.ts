import type { TestInfo } from '@playwright/test';

export const reportPeriods = [
  'daily',
  'weekly',
  'monthly',
  'yearly',
] as const;

export type ReportPeriod = (typeof reportPeriods)[number];

export function createOrderId(testInfo: Pick<TestInfo, 'testId'>) {
  return `order-${testInfo.testId}`;
}
