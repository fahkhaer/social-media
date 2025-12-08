export type FeedResponse = {
  success: boolean;
  message: string;
  data: FeedData;
};

export type FeedData = {
  items: FeedItem[];
  pagination: Pagination;
};

export type FeedItem = {
  id: number;
  imageUrl: string;
  caption: string;
  createdAt: string;
  author: Author;
  likeCount: number;
  commentCount: number;
  likedByMe: boolean;
};

export type Author = {
  id: number;
  username: string;
  name: string;
  avatarUrl: string | null;
};

export type Pagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type DetailPostResponse = {
  success: boolean;
  message: string;
  data: FeedItem; 
};
