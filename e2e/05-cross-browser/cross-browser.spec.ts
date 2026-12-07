import { test, expect } from '../../fixture/fixtures';
import { assignmentUrl, requiredEnv } from '../../utils/env';

test('shop checkout works in each browser project', async ({
  loginPage,
  productsPage,
  cartPage,
  browserName,
}) => {
  test.info().annotations.push({
    type: 'browser',
    description: browserName,
  });

  await loginPage.open(
    assignmentUrl('/testing/cross-browser/shop', 'SHOP_ASSIGNMENT_TOKEN')
  );
  await loginPage.signIn(
    requiredEnv('CROSS_BROWSER_SHOP_EMAIL'),
    requiredEnv('CROSS_BROWSER_SHOP_PASSWORD')
  );
  await productsPage.add('product-mug');
  await productsPage.add('product-notebook');
  await productsPage.openCart();
  await cartPage.placeOrder();

  await expect(cartPage.confirmation).toBeVisible();
});
