import { prepareCommentPayload } from '@_src/api/factories/comment-payload.api.factory';
import { apiLinks } from '@_src/api/utils/api.utils';
import { expect, test } from '@_src/fixtures';
import { faker } from '@faker-js/faker/locale/en';

test.describe('Verify comments modify operations', () => {
  test.describe(
    'Verify comments PUT operations',
    { tag: ['@crud', '@api', '@comment', '@put'] },
    () => {
      test(
        'should modify a comment with logged-in user',
        { tag: '@GAD-R10-02' },
        async ({ authRequest, comment }) => {
          // Arrange
          const expectedStatusCode = 200;
          const modifiedCommentData = prepareCommentPayload(comment.article_id);

          // Act
          const responseCommentModified = await authRequest.put(
            `${apiLinks.commentsUrl}/${comment.id}`,
            {
              data: modifiedCommentData,
            },
          );

          // Assert
          const actualResponseStatus = responseCommentModified.status();
          expect(
            actualResponseStatus,
            `expect status code ${expectedStatusCode}, and received ${actualResponseStatus}`,
          ).toBe(expectedStatusCode);

          // Assert check modified comment
          const modifiedCommentGet = await authRequest.get(
            `${apiLinks.commentsUrl}/${comment.id}`,
          );
          const modifiedCommentJson = await modifiedCommentGet.json();

          expect
            .soft(modifiedCommentJson.body)
            .toEqual(modifiedCommentData.body);
          expect.soft(comment.body).not.toEqual(modifiedCommentData.body);
        },
      );

      test(
        'should not modify a comment with a non logged-in user',
        { tag: '@GAD-R10-02' },
        async ({ request, comment }) => {
          // Arrange
          const expectedStatusCode = 401;
          const modifiedCommentData = prepareCommentPayload(comment.article_id);

          // Act
          const responseCommentNotModified = await request.put(
            `${apiLinks.commentsUrl}/${comment.id}`,
            {
              data: modifiedCommentData,
            },
          );

          // Assert
          const actualResponseStatus = responseCommentNotModified.status();
          expect(
            actualResponseStatus,
            `expect status code ${expectedStatusCode}, and received ${actualResponseStatus}`,
          ).toBe(expectedStatusCode);

          // Assert non modified comment
          const modifiedCommentGet = await request.get(
            `${apiLinks.commentsUrl}/${comment.id}`,
          );

          const modifiedCommentGetJson = await modifiedCommentGet.json();

          expect
            .soft(modifiedCommentGetJson.body)
            .not.toEqual(modifiedCommentData.body);
          expect.soft(modifiedCommentGetJson.body).toEqual(comment.body);
        },
      );

      test(
        'should create a comment with PUT if comment does not exist',
        { tag: '@GAD-R10-02' },
        async ({ authRequest, article }) => {
          // Arrange
          const expectedStatusCode = 201;
          const unusedCommentId = faker.number.int({
            min: 1_000_000,
            max: 1_000_000_000,
          });
          const commentData = prepareCommentPayload(article.id);

          // Act
          const responseCommentPut = await authRequest.put(
            `${apiLinks.commentsUrl}/${unusedCommentId}`,
            {
              data: commentData,
            },
          );

          // Assert
          const responseCommentStatus = responseCommentPut.status();
          expect(
            responseCommentStatus,
            `expect status code ${expectedStatusCode}, and received ${responseCommentStatus}`,
          ).toBe(expectedStatusCode);

          // Assert created comment
          const createdComment = await responseCommentPut.json();
          const createdCommentGet = await authRequest.get(
            `${apiLinks.commentsUrl}/${createdComment.id}`,
          );
          const createdCommentJson = await createdCommentGet.json();
          expect.soft(createdCommentJson.body).toEqual(commentData.body);
          expect.soft(createdCommentJson.article_id).toEqual(article.id);
        },
      );
    },
  );

  test.describe(
    'Verify comments PATCH operations',
    { tag: ['@crud', '@api', '@comment', '@patch'] },
    () => {
      test(
        'should partially modify a comment with logged-in user',
        { tag: '@GAD-R10-03' },
        async ({ authRequest, comment }) => {
          // Arrange
          const expectedStatusCode = 200;
          const modifiedCommentData = prepareCommentPayload(comment.article_id);

          // Act
          const responseCommentModified = await authRequest.patch(
            `${apiLinks.commentsUrl}/${comment.id}`,
            {
              data: { body: modifiedCommentData.body },
            },
          );

          // Assert
          const actualResponseStatus = responseCommentModified.status();
          expect(
            actualResponseStatus,
            `expect status code ${expectedStatusCode}, and received ${actualResponseStatus}`,
          ).toBe(expectedStatusCode);

          // Assert check modified comment
          const modifiedCommentGet = await authRequest.get(
            `${apiLinks.commentsUrl}/${comment.id}`,
          );
          const modifiedCommentJson = await modifiedCommentGet.json();

          expect
            .soft(modifiedCommentJson.body)
            .toEqual(modifiedCommentData.body);
          expect.soft(comment.body).not.toEqual(modifiedCommentData.body);
        },
      );

      test(
        'should not partially modify a comment with a non logged-in user',
        { tag: '@GAD-R10-03' },
        async ({ request, comment }) => {
          // Arrange
          const expectedStatusCode = 401;
          const modifiedCommentData = prepareCommentPayload(comment.article_id);

          // Act
          const responseCommentNotModified = await request.patch(
            `${apiLinks.commentsUrl}/${comment.id}`,
            {
              data: { body: modifiedCommentData.body },
            },
          );

          // Assert
          const actualResponseStatus = responseCommentNotModified.status();
          expect(
            actualResponseStatus,
            `expect status code ${expectedStatusCode}, and received ${actualResponseStatus}`,
          ).toBe(expectedStatusCode);

          // Assert non modified comment
          const modifiedCommentGet = await request.get(
            `${apiLinks.commentsUrl}/${comment.id}`,
          );

          const modifiedCommentGetJson = await modifiedCommentGet.json();

          expect
            .soft(modifiedCommentGetJson.body)
            .not.toEqual(modifiedCommentData.body);
          expect.soft(modifiedCommentGetJson.body).toEqual(comment.body);
        },
      );
    },
  );
});
