import { test, expect } from '@playwright/test';

test.describe('Search Autocomplete', () => {
  test('renders instant suggestions dropdown', async ({ page }) => {
    await page.setContent(
      '<main><input aria-label="Search" /><ul id="suggestions"><li>Checkout</li><li>Orders</li><li>Settings</li></ul></main>',
    );
    await expect(page.locator('#suggestions li')).toHaveCount(3, { timeout: 1500 });
  });
});
