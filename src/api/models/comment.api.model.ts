export interface CommentPayload {
  body: string;
  date: string;
  article_id: number;
}

export interface Comment extends CommentPayload {
  id: number;
}
