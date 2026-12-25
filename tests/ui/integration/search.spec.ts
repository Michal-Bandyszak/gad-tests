import { expect, test } from '@_src/fixtures';
import { waitForResponse } from '@_src/ui/utils/wait.util';

test.describe('Verify search component for articles', () => {
  test(
    'GO button should fetch articles',
    { tag: '@GAD-R07-01' },
    async ({ articlesPage, page }) => {
      //Arrange
      await expect(articlesPage.goSearchButton).toBeInViewport();
      const responsePromise = waitForResponse({ page, url: '/api/articles' });
      //Act
      await articlesPage.goSearchButton.click();
      const response = await responsePromise;
      const body = await response.json();
      //Assert
      expect(response.ok()).toBeTruthy();
      expect(body).toHaveLength(6);
    },
  );
});
