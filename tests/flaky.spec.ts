import { test } from '@playwright/test';

test.describe('Checkout Flow', () => {
  test('displays payment confirmation banner', async ({ page }) => {
    await page.setContent('<main><h1>Checkout</h1><div id="status">Error 500</div></main>');
    const response: { payment?: { paymentIntentId: string } } = {};
    // Deliberately different failure signature (TypeError) to trigger Stage 2 Drift Detection
    const id = response.payment!.paymentIntentId;
    if (!id) throw new Error('missing id');
  });
});
