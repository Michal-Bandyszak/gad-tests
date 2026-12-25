import { apiLinks } from '@_src/api/utils/api.utils';
import { expect, test } from '@_src/fixtures';

test.describe(
  'Verify articles DELETE operations',
  { tag: ['@crud', '@article', '@api'] },
  () => {
    test(
      'should delete an article with logged-in user',
      { tag: '@GAD-R09-05' },
      async ({ authRequest, article }) => {
        // Arrange
        const expectedStatusCode = 200;
        const articleId = article.id;

        // Act
        const responseArticleDelete = await authRequest.delete(
          `${apiLinks.articlesUrl}/${articleId}`,
        );

        // Assert
        const actualResponseStatus = responseArticleDelete.status();
        expect(
          actualResponseStatus,
          `expected status code ${expectedStatusCode}, and received ${actualResponseStatus}`,
        ).toBe(expectedStatusCode);

        // Assert check deleted article
        const responseArticleGet = await authRequest.get(
          `${apiLinks.articlesUrl}/${articleId}`,
        );
        const expectedDeletedArticleStatusCode = 404;
        expect(
          responseArticleGet.status(),
          `expect status code ${expectedDeletedArticleStatusCode}, and received ${responseArticleGet.status()} `,
        ).toBe(expectedDeletedArticleStatusCode);
      },
    );

    test(
      'should not delete an article with non logged-in user',
      { tag: '@GAD-R09-05' },
      async ({ request, article }) => {
        // Arrange
        const expectedStatusCode = 401;
        const articleId = article.id;

        // Act
        const responseArticleDelete = await request.delete(
          `${apiLinks.articlesUrl}/${articleId}`,
        );

        // Assert
        const actualResponseStatus = responseArticleDelete.status();
        expect(
          actualResponseStatus,
          `expected status code ${expectedStatusCode}, and received ${actualResponseStatus}`,
        ).toBe(expectedStatusCode);

        // Assert check not deleted article
        const responseArticleGet = await request.get(
          `${apiLinks.articlesUrl}/${articleId}`,
        );
        const expectedNotDeletedArticleStatusCode = 200;
        expect(
          responseArticleGet.status(),
          `expected status code ${expectedNotDeletedArticleStatusCode}, and received ${responseArticleGet.status()}`,
        ).toBe(expectedNotDeletedArticleStatusCode);
      },
    );
  },
);
