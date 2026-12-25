import { prepareArticlePayload } from '@_src/api/factories/article-payload.api.factory';
import { apiLinks } from '@_src/api/utils/api.utils';
import { expect, test } from '@_src/fixtures';

test.describe(
  'Verify article CREATE operations',
  { tag: ['@crud', '@article', '@api'] },
  () => {
    test(
      'should not create an article without a logged-in user',
      { tag: '@GAD-R09-03' },
      async ({ request }) => {
        // Arrange
        const expectedStatusCode = 401;
        const articleData = prepareArticlePayload();

        // Act
        const response = await request.post(apiLinks.articlesUrl, {
          data: articleData,
        });

        // Assert
        expect(response.status()).toBe(expectedStatusCode);
      },
    );
  },
);

test.describe(
  'Verify article CREATE operations by a logged-in user',
  { tag: ['@crud', '@article', '@api'] },
  () => {
    test(
      'should create an article with logged-in user',
      { tag: '@GAD-R09-03' },
      async ({ authRequest }) => {
        // Arrange
        const expectedStatusCode = 201;
        const articleData = prepareArticlePayload();

        // Act
        const response = await authRequest.post(apiLinks.articlesUrl, {
          data: articleData,
        });

        // Assert
        expect(response.status()).toBe(expectedStatusCode);

        const articleJson = await response.json();
        expect.soft(articleJson.title).toEqual(articleData.title);
        expect.soft(articleJson.body).toEqual(articleData.body);
      },
    );
  },
);
