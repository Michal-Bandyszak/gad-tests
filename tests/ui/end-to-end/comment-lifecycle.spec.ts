import { prepareRandomComment } from '@_src/factories/comment.factory';
import { expect, loggedInTest } from '@_src/fixtures';
import { AddCommentModel } from '@_src/models/comment.model';

loggedInTest.describe('Create, verify and update comment', () => {
  loggedInTest(
    'operate on comments',
    { tag: ['@GAD-R05-01', '@GAD-R05-02'] },
    async ({ article, articlePage }) => {
      const newCommentData = prepareRandomComment();
      await articlePage.goto(`?id=${article.id}`);

      await loggedInTest.step('create new comment', async () => {
        // Arrange
        const expectedCommentCreatedPopup = 'Comment was created';
        const expectedAddCommentHeader = 'Add New Comment';

        // Act
        const addCommentView = await articlePage.clickAddCommentButton();
        await expect
          .soft(addCommentView.addNewHeader)
          .toHaveText(expectedAddCommentHeader);

        await addCommentView.createComment(newCommentData);

        // Assert
        await expect
          .soft(articlePage.alertPopup)
          .toHaveText(expectedCommentCreatedPopup);
      });

      let commentPage = await loggedInTest.step('verify comment', async () => {
        // Act
        const articleComment = articlePage.getArticleComment(
          newCommentData.body,
        );
        await expect(articleComment.body).toHaveText(newCommentData.body);

        const commentPage = await articlePage.clickCommentLink(articleComment);

        // Assert
        await expect(commentPage.commentBody).toHaveText(newCommentData.body);

        return commentPage;
      });

      let editCommentData: AddCommentModel;

      await loggedInTest.step('update comment', async () => {
        // Arrange
        const expectedCommentUpdatePopup = 'Comment was updated';

        editCommentData = prepareRandomComment();

        // Act
        const editCommentView = await commentPage.clickEditButton();
        commentPage = await editCommentView.updateComment(editCommentData);

        // Assert
        await expect
          .soft(commentPage.alertPopup)
          .toHaveText(expectedCommentUpdatePopup);
        await expect(commentPage.commentBody).toHaveText(editCommentData.body);
      });

      await loggedInTest.step(
        'verify updated comment in article page',
        async () => {
          // Act
          const articlePage = await commentPage.clickReturnLink();
          const updatedArticleComment = articlePage.getArticleComment(
            editCommentData.body,
          );

          // Assert
          await expect(updatedArticleComment.body).toHaveText(
            editCommentData.body,
          );
        },
      );
    },
  );

  loggedInTest(
    'user can add more than one comment to article',
    { tag: ['@GAD-R05-03'] },
    async ({ article, articlePage }) => {
      await articlePage.goto(`?id=${article.id}`);

      await loggedInTest.step('create first comment', async () => {
        // Arrange
        const expectedCommentCreatedPopup = 'Comment was created';
        const newCommentData = prepareRandomComment();

        // Act
        const addCommentView = await articlePage.clickAddCommentButton();
        await addCommentView.createComment(newCommentData);

        // Assert
        await expect
          .soft(articlePage.alertPopup)
          .toHaveText(expectedCommentCreatedPopup);
      });

      await loggedInTest.step('create and verify second comment', async () => {
        const secondCommentBody = await loggedInTest.step(
          'create comment',
          async () => {
            const secondCommentData = prepareRandomComment();
            const addCommentView = await articlePage.clickAddCommentButton();
            await addCommentView.createComment(secondCommentData);
            return secondCommentData.body;
          },
        );

        await loggedInTest.step('verify comment', async () => {
          const articleComment =
            articlePage.getArticleComment(secondCommentBody);
          await expect(articleComment.body).toHaveText(secondCommentBody);
          const commentPage =
            await articlePage.clickCommentLink(articleComment);
          await expect(commentPage.commentBody).toHaveText(secondCommentBody);
        });
      });
    },
  );
});
