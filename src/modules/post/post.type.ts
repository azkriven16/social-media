export interface Post {
  id: number;
  title: string;
  image_url: string;
  avatar_url?: string | null;
  like_count: number;
  comment_count: number;
  created_at: string;
  content: string;
}

export interface PostInput {
  title: string;
  content: string;
  avatar_url: string | null;
  community_id?: number | null;
}

export interface PostWithCommunity extends Post {
  communities: {
    name: string;
  };
}
