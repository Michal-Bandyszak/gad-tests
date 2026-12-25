import { prepareRandomArticle } from '@_src/factories/article.factory';
import { expect, loggedInTest } from '@_src/fixtures';
import { waitForResponse } from '@_src/ui/utils/wait.util';

loggedInTest.describe('Verify articles', () => {
  loggedInTest(
    'reject creating article without title',
    { tag: ['@GAD-R04-01', '@GAD-R07-03'] },
    async ({ addArticleView, page }) => {
      // Arrange
      const expectedErrorMessage = 'Article was not created';
      const expectedResponseCode = 422;

      const articleData = prepareRandomArticle();
      articleData.title = '';

      const responsePromise = waitForResponse({
        page,
        url: '/api/articles',
        method: 'POST',
      });
      // Act
      await addArticleView.createArticle(articleData);
      const response = await responsePromise;

      // Assert
      await expect(addArticleView.alertPopup).toHaveText(expectedErrorMessage);
      expect(response.status()).toBe(expectedResponseCode);
    },
  );

  loggedInTest(
    'reject creating article without body',
    { tag: ['@GAD-R04-01', '@GAD-R07-03'] },
    async ({ addArticleView, page }) => {
      // Arrange
      const expectedErrorMessage = 'Article was not created';
      const expectedResponseCode = 422;
      const articleData = prepareRandomArticle();
      articleData.body = '';

      const responsePromise = waitForResponse({
        page,
        url: '/api/articles',
        method: 'POST',
      });
      // Act
      await addArticleView.createArticle(articleData);
      const response = await responsePromise;
      // Assert
      await expect(addArticleView.alertPopup).toHaveText(expectedErrorMessage);
      expect(response.status()).toBe(expectedResponseCode);
    },
  );

  loggedInTest.describe('title length', () => {
    loggedInTest(
      'reject creating article with title exceeding 128 characters',
      { tag: ['@GAD-R04-02', '@GAD-R07-03'] },
      async ({ addArticleView, page }) => {
        // Arrange
        const expectedErrorMessage = 'Article was not created';
        const expectedResponseCode = 422;
        const articleData = prepareRandomArticle(129);

        // Act
        const responsePromise = waitForResponse({
          page,
          url: '/api/articles',
          method: 'POST',
        });
        await addArticleView.createArticle(articleData);
        const response = await responsePromise;
        // Assert
        await expect(addArticleView.alertPopup).toHaveText(
          expectedErrorMessage,
        );
        expect(response.status()).toBe(expectedResponseCode);
      },
    );

    loggedInTest(
      'create article with title with 128 characters',
      { tag: ['@GAD-R04-02'] },
      async ({ addArticleView }) => {
        // Arrange
        const articleData = prepareRandomArticle(128);

        // Act
        const articlePage = await addArticleView.createArticle(articleData);

        // Assert
        await expect
          .soft(articlePage.articleTitle)
          .toHaveText(articleData.title);
      },
    );

    loggedInTest(
      'should return created article from API',
      { tag: ['@GAD-R07-04'] },
      async ({ addArticleView, page }) => {
        // Arrange
        const articleData = prepareRandomArticle();
        const responsePromise = waitForResponse({
          page,
          url: '/api/articles/',
          method: 'GET',
        });

        // Act
        const articlePage = await addArticleView.createArticle(articleData);
        const response = await responsePromise;

        // Assert
        await expect
          .soft(articlePage.articleTitle)
          .toHaveText(articleData.title);
        expect(response.ok()).toBeTruthy();
      },
    );
  });
});
