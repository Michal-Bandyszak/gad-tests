import { AddCommentModel } from '@_src/models/comment.model';
import { CommentPage } from '@_src/ui/pages/comment.page';
import { Page } from '@playwright/test';

export class EditCommentView {
  bodyInput = this.page.getByTestId('body-input');
  updateButton = this.page.getByTestId('update-button');

  async updateComment(commentData: AddCommentModel): Promise<CommentPage> {
    await this.bodyInput.fill(commentData.body);
    await this.updateButton.click();
    return new CommentPage(this.page);
  }

  constructor(private page: Page) {}
}
