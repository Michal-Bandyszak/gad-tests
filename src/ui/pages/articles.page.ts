import { MainMenuComponent } from '@_src/ui/components/main-menu.component';
import { ArticlePage } from '@_src/ui/pages/article.page';
import { BasePage } from '@_src/ui/pages/base.page';
import { AddArticleView } from '@_src/ui/views/add-article.view';

export class ArticlesPage extends BasePage {
  url = '/articles.html';
  mainMenu = new MainMenuComponent(this.page);
  addArticleButtonLogged = this.page.getByRole('button', {
    name: 'Add Article',
  });
  searchInput = this.page.getByTestId('search-input');
  goSearchButton = this.page.getByTestId('search-button');
  noResultText = this.page.getByTestId('no-results');
  async goto(parameters = ''): Promise<void> {
    await super.goto(parameters);
    await this.waitForArticles();
  }

  // The list is fetched after page load; searching earlier can be overwritten.
  async waitForArticles(): Promise<void> {
    await this.page
      .getByTestId(/^article-\d+-title$/)
      .first()
      .waitFor();
  }

  async gotoArticle(title: string): Promise<ArticlePage> {
    await this.page.getByText(title).click();
    return new ArticlePage(this.page);
  }

  async searchForArticle(title: string): Promise<ArticlesPage> {
    await this.searchInput.fill(title);
    await this.goSearchButton.click();
    return this;
  }

  async clickAddArticleButtonLogged(): Promise<AddArticleView> {
    await this.addArticleButtonLogged.click();
    return new AddArticleView(this.page);
  }
}
