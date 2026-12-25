import { expect, test } from '@_src/fixtures';

test.describe('Verify service main pages', () => {
  test('home page title', { tag: '@GAD-R01-01' }, async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle('🦎 GAD');
  });

  test('articles page title', { tag: '@GAD-R01-02' }, async ({ page }) => {
    await page.goto('/articles.html');

    await expect(page).toHaveTitle(/Articles/);
  });

  test('comments page title', { tag: '@GAD-R01-02' }, async ({ page }) => {
    await page.goto('/comments.html');

    await expect(page).toHaveTitle(/Comments/);
  });
});
