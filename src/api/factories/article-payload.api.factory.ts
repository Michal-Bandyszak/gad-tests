import { ArticlePayload } from '@_src/api/models/article.api.model';
import { prepareRandomArticle } from '@_src/factories/article.factory';

export function prepareArticlePayload(): ArticlePayload {
  const { title, body } = prepareRandomArticle();

  return {
    title,
    body,
    date: new Date().toISOString(),
    image:
      '.\\data\\images\\256\\testing_app_0b34c17e-fe37-4887-a127-d0ee6eb9d7dc.jpg',
  };
}
