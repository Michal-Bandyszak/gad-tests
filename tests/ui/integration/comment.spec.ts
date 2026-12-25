import { prepareRandomComment } from '@_src/factories/comment.factory';
import { expect, loggedInTest } from '@_src/fixtures';
import { waitForResponse } from '@_src/ui/utils/wait.util';

loggedInTest.describe('Verify comment', () => {
  loggedInTest(
    'should return created comment',
    { tag: '@GAD-R07-06' },
    async ({ article, articlePage, page }) => {
      // Arrange
      const expectedCommentCreatedPopup = 'Comment was created';

      const newCommentData = prepareRandomComment();
      await articlePage.goto(`?id=${article.id}`);
      const addCommentView = await articlePage.clickAddCommentButton();

      const waitParams = {
        page,
        url: '/api/comments',
        method: 'GET',
        text: newCommentData.body,
      };
      const responsePromise = waitForResponse(waitParams);

      // Act
      await addCommentView.createComment(newCommentData);
      const response = await responsePromise;

      // Assert
      await expect
        .soft(articlePage.alertPopup)
        .toHaveText(expectedCommentCreatedPopup);

      expect(response.ok()).toBeTruthy();
    },
  );
});
