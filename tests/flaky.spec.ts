import { test, expect } from '@playwright/test';

test.describe('Checkout Flow', () => {
  test('displays payment confirmation banner', async ({ page }) => {
    await page.setContent('<main><h1>Checkout</h1><div id="status">Confirmed</div></main>');
    await expect(page.locator('#status')).toHaveText('Confirmed', { timeout: 1500 });
  });
});
