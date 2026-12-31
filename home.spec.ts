import { test, expect } from '@playwright/test';
test('dashboard opens and language can switch', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Anatomy & Physiology/i })).toBeVisible();
  await page.getByRole('button', { name: 'العربية' }).click();
  await expect(page.getByRole('heading', { name: /مرحبًا بكِ/i })).toBeVisible();
});
