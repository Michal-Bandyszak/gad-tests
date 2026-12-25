import { expect, test } from '@_src/fixtures';

test.describe('Verify menu main button', () => {
  test(
    'comments button navigates to comments page',
    { tag: '@GAD-R01-03' },
    async ({ articlesPage, page }) => {
      // Act
      await articlesPage.mainMenu.clickCommentButton();

      // Assert
      await expect(page).toHaveTitle(/Comments/);
    },
  );

  test(
    'articles button navigates to articles page',
    { tag: '@GAD-R01-03' },
    async ({ commentsPage, page }) => {
      // Act
      await commentsPage.mainMenu.clickArticlesButton();

      // Assert
      await expect(page).toHaveTitle(/Articles/);
    },
  );

  test(
    'home page button navigates to main page',
    { tag: '@GAD-R01-03' },
    async ({ articlesPage, page }) => {
      // Act
      await articlesPage.mainMenu.clickHomePageButton();

      // Assert
      // Every page title contains "GAD", so the URL is what proves the move.
      await expect(page).toHaveURL('/');
      await expect(page).toHaveTitle('🦎 GAD');
    },
  );
});
