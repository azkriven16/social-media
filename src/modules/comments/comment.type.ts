export interface NewComment {
  content: string;
  parent_comment_id?: string | null;
}

export interface Comment {
  id: number;
  post_id: number;
  parent_comment_id?: number | null;
  content: string;
  created_at: string;
  author: string;
}
