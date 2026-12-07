import { test, expect } from '../../fixture/fixtures';
import { assignmentUrl, requiredEnv } from '../../utils/env';

test('checkout uses the page-object fixture flow', async ({
  loginPage,
  productsPage,
  cartPage,
}) => {
  await loginPage.open(
    assignmentUrl('/testing/page-objects/shop', 'PAGE_OBJECTS_ASSIGNMENT_TOKEN')
  );
  await loginPage.signIn(
    requiredEnv('PAGE_OBJECTS_SHOP_EMAIL'),
    requiredEnv('PAGE_OBJECTS_SHOP_PASSWORD')
  );
  await productsPage.add('product-mug');
  await productsPage.add('product-notebook');
  await productsPage.openCart();
  await cartPage.placeOrder();

  await expect(cartPage.confirmation).toBeVisible();
});
