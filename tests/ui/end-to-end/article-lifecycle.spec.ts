import { prepareRandomArticle } from '@_src/factories/article.factory';
import { expect, loggedInTest } from '@_src/fixtures';

loggedInTest.describe('Create, verify and delete Article', () => {
  loggedInTest(
    'create new article',
    { tag: '@GAD-R04-01' },
    async ({ addArticleView }) => {
      // Arrange
      const articleData = prepareRandomArticle();

      // Act
      const articlePage = await addArticleView.createArticle(articleData);

      // Assert
      await expect.soft(articlePage.articleTitle).toHaveText(articleData.title);
      await expect
        .soft(articlePage.articleBody)
        .toHaveText(articleData.body, { useInnerText: true });
    },
  );

  loggedInTest(
    'User can access single article',
    { tag: '@GAD-R04-03' },
    async ({ article, articlesPage }) => {
      // Act
      await articlesPage.searchForArticle(article.title);
      const articlePage = await articlesPage.gotoArticle(article.title);

      // Assert
      await expect.soft(articlePage.articleTitle).toHaveText(article.title);
      await expect
        .soft(articlePage.articleBody)
        .toHaveText(article.body, { useInnerText: true });
    },
  );

  loggedInTest(
    'User can delete added article',
    { tag: '@GAD-R04-04' },
    async ({ article, articlePage, page }) => {
      // Arrange
      const expectedNoResultText = 'No data';
      await articlePage.goto(`?id=${article.id}`);

      // Act
      const articlesPage = await articlePage.deleteArticle();

      // Assert
      await expect(page).toHaveURL(/\/articles\.html/);
      await expect(page).toHaveTitle(/Articles/);

      await articlesPage.waitForArticles();
      await articlesPage.searchForArticle(article.title);
      await expect(articlesPage.noResultText).toHaveText(expectedNoResultText);
    },
  );
});
