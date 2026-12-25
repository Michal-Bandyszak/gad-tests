import { prepareArticlePayload } from '@_src/api/factories/article-payload.api.factory';
import { Article } from '@_src/api/models/article.api.model';
import { apiLinks } from '@_src/api/utils/api.utils';
import { APIRequestContext, expect } from '@playwright/test';

export async function createArticleWithApi(
  request: APIRequestContext,
): Promise<Article> {
  const response = await request.post(apiLinks.articlesUrl, {
    data: prepareArticlePayload(),
  });
  expect(
    response.status(),
    `Article was not created: ${await response.text()}`,
  ).toBe(201);
  const article: Article = await response.json();

  // The new article may not be readable immediately.
  await expect(async () => {
    const readResponse = await request.get(
      `${apiLinks.articlesUrl}/${article.id}`,
    );
    expect(readResponse.status()).toBe(200);
  }).toPass({ timeout: 2_000 });

  return article;
}
