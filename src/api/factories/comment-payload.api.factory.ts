import { CommentPayload } from '@_src/api/models/comment.api.model';
import { prepareRandomComment } from '@_src/factories/comment.factory';

export function prepareCommentPayload(articleId: number): CommentPayload {
  return {
    body: prepareRandomComment().body,
    date: new Date().toISOString(),
    article_id: articleId,
  };
}
