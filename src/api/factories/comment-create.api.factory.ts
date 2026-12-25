import { prepareCommentPayload } from '@_src/api/factories/comment-payload.api.factory';
import { Comment } from '@_src/api/models/comment.api.model';
import { apiLinks } from '@_src/api/utils/api.utils';
import { APIRequestContext, expect } from '@playwright/test';

export async function createCommentWithApi(
  request: APIRequestContext,
  articleId: number,
): Promise<Comment> {
  const response = await request.post(apiLinks.commentsUrl, {
    data: prepareCommentPayload(articleId),
  });
  expect(
    response.status(),
    `Comment was not created: ${await response.text()}`,
  ).toBe(201);
  const comment: Comment = await response.json();

  // The new comment may not be readable immediately.
  await expect(async () => {
    const readResponse = await request.get(
      `${apiLinks.commentsUrl}/${comment.id}`,
    );
    expect(readResponse.status()).toBe(200);
  }).toPass({ timeout: 2_000 });

  return comment;
}
