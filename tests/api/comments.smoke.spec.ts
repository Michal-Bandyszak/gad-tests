import { apiLinks } from '@_src/api/utils/api.utils';
import { expect, test } from '@_src/fixtures';

test.describe(
  'Verify comments API endpoint',
  { tag: ['@GAD-R08-02', '@smoke'] },
  () => {
    test('GET comments returns status code 200', async ({ request }) => {
      // Arrange
      const expectedStatusCode = 200;

      // Act
      const response = await request.get(apiLinks.commentsUrl);

      // Assert
      expect(response.status()).toBe(expectedStatusCode);
    });

    test(
      'GET comments should return at least one comment',
      { tag: '@predefined_data' },
      async ({ request }) => {
        // Act
        const response = await request.get(apiLinks.commentsUrl);
        const responseJson = await response.json();

        // Assert
        expect(responseJson.length).toBeGreaterThan(0);
      },
    );

    test(
      'GET comments should return comments with required fields',
      { tag: '@predefined_data' },
      async ({ request }) => {
        // Arrange
        const expectedCommentShape = {
          id: expect.any(Number),
          article_id: expect.any(Number),
          user_id: expect.any(Number),
          body: expect.any(String),
          date: expect.any(String),
        };

        // Act
        const response = await request.get(apiLinks.commentsUrl);
        const responseJson = await response.json();

        // Assert
        expect(responseJson[0]).toMatchObject(expectedCommentShape);
      },
    );
  },
);
