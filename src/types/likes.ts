import { Pagination } from './feed';

export type LikeUser = {
  id: number;
  username: string;
  name: string;
  avatarUrl: string | null;
  isFollowedByMe: boolean;
  isMe: boolean;
  followsMe: boolean;
};

export type LikesData = {
  users: LikeUser[];
  pagination: Pagination;
};

export type LikesResponse = {
  success: boolean;
  message: string;
  data: LikesData;
};
