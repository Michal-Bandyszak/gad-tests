import { apiLinks } from '@_src/api/utils/api.utils';
import { expect, test } from '@_src/fixtures';

test.describe(
  'Verify articles API endpoint',
  { tag: ['@GAD-R08-01', '@smoke'] },
  () => {
    test(
      'GET articles should return a list of articles with required fields',
      { tag: '@predefined_data' },
      async ({ request }) => {
        // Arrange
        const expectedStatusCode = 200;
        const expectedArticleShape = {
          id: expect.any(Number),
          user_id: expect.any(Number),
          body: expect.any(String),
          date: expect.any(String),
          image: expect.any(String),
        };

        // Act
        const response = await request.get(apiLinks.articlesUrl);
        const responseJson = await response.json();

        // Assert
        expect(response.status()).toBe(expectedStatusCode);
        expect(responseJson.length).toBeGreaterThan(0);
        expect(responseJson[0]).toMatchObject(expectedArticleShape);
      },
    );
  },
);
