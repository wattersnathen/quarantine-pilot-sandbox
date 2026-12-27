import { test, expect } from '@playwright/test';

test.describe('Sandbox Baseline', () => {
  test('renders inline welcome page', async ({ page }) => {
    await page.setContent('<main><h1>Quarantine Sandbox</h1><button>Ready</button></main>');
    await expect(page.getByRole('heading', { name: 'Quarantine Sandbox' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Ready' })).toBeEnabled();
  });
});
