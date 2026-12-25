import { prepareCommentPayload } from '@_src/api/factories/comment-payload.api.factory';
import { apiLinks } from '@_src/api/utils/api.utils';
import { expect, test } from '@_src/fixtures';

test.describe(
  'Verify comments create operations',
  { tag: ['@crud', '@api', '@comments'] },
  () => {
    test(
      'should not create a comment without a logged-in user',
      { tag: '@GAD-R08-04' },
      async ({ request, article }) => {
        // Arrange
        const expectedStatusCode = 401;
        const commentData = prepareCommentPayload(article.id);

        // Act
        const response = await request.post(apiLinks.commentsUrl, {
          data: commentData,
        });

        // Assert
        expect(response.status()).toBe(expectedStatusCode);
      },
    );

    test(
      'should create a comment with logged-in user',
      { tag: '@GAD-R08-04' },
      async ({ authRequest, article }) => {
        // Arrange
        const expectedStatusCode = 201;
        const commentData = prepareCommentPayload(article.id);

        // Act
        const response = await authRequest.post(apiLinks.commentsUrl, {
          data: commentData,
        });

        // Assert
        expect(response.status()).toBe(expectedStatusCode);

        const comment = await response.json();
        expect.soft(comment.body).toEqual(commentData.body);
      },
    );
  },
);
