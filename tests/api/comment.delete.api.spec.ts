import { apiLinks } from '@_src/api/utils/api.utils';
import { expect, test } from '@_src/fixtures';

test.describe(
  'Verify comments delete operations',
  { tag: ['@crud', '@api', '@comment', '@delete'] },
  () => {
    test(
      'should delete a comment with logged-in user',
      { tag: '@GAD-R08-06' },
      async ({ authRequest, comment }) => {
        // Arrange
        const expectedStatusCode = 200;

        // Act
        const responseCommentDeleted = await authRequest.delete(
          `${apiLinks.commentsUrl}/${comment.id}`,
        );

        // Assert
        const actualResponseStatus = responseCommentDeleted.status();
        expect(
          actualResponseStatus,
          `expect status code ${expectedStatusCode}, and received ${actualResponseStatus}`,
        ).toBe(expectedStatusCode);

        // Assert deleted comment
        const expectedStatusDeletedComment = 404;
        const responseCommentGet = await authRequest.get(
          `${apiLinks.commentsUrl}/${comment.id}`,
        );
        expect(responseCommentGet.status()).toBe(expectedStatusDeletedComment);
      },
    );

    test(
      'should not delete a comment with a non logged-in user',
      { tag: '@GAD-R08-06' },
      async ({ request, comment }) => {
        // Arrange
        const expectedStatusCode = 401;

        // Act
        const responseCommentNotDeleted = await request.delete(
          `${apiLinks.commentsUrl}/${comment.id}`,
        );

        // Assert
        const actualResponseStatus = responseCommentNotDeleted.status();
        expect(
          actualResponseStatus,
          `expect status code ${expectedStatusCode}, and received ${actualResponseStatus}`,
        ).toBe(expectedStatusCode);

        // Assert non deleted comment
        const expectedStatusNotDeletedComment = 200;

        const responseCommentNotDeletedGet = await request.get(
          `${apiLinks.commentsUrl}/${comment.id}`,
        );

        expect(
          responseCommentNotDeletedGet.status(),
          `expect status code ${expectedStatusNotDeletedComment}, and received ${responseCommentNotDeletedGet.status()}`,
        ).toBe(expectedStatusNotDeletedComment);
      },
    );
  },
);
