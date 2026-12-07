import { mergeTests } from '@playwright/test';

import { authTest } from './auth';
import { shopTest } from './shop';

export const test = mergeTests(authTest, shopTest);

export { expect } from '@playwright/test';