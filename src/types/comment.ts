import { Author, Pagination } from './feed';

export type CommentItem = {
  id: number;
  text: string;
  createdAt: string;
  author: Author;
};

export type CommentData = {
  comments: CommentItem[];
  pagination: Pagination;
};

export type CommentResponse = {
  success: boolean;
  message: string;
  data: CommentData;
};
