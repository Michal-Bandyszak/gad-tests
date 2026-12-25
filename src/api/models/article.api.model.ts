export interface ArticlePayload {
  title: string;
  body: string;
  date: string;
  image: string;
}

export interface Article extends ArticlePayload {
  id: number;
}
