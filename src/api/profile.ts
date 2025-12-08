import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { baseUrl } from '../app/config';
import { ProfileData, SearchResponse, SearchUser } from '../types/profile';

export function getProfile(username: string, token: string) {
  return useQuery({
    queryKey: ['profile', username],
    queryFn: async () => {
      const res = await axios.get(`${baseUrl}/api/users/${username}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data.data;
    },
    enabled: !!username && !!token,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });
}


export function getUserPosts(username: string, token: string) {
  return useQuery({
    queryKey: ['user-posts', username],
    queryFn: async () => {
      const res = await axios.get(`${baseUrl}/api/users/${username}/posts`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data.data.posts;
    },
    enabled: !!username && !!token,
  });
}

export function getUserLikedPosts(username: string, token: string) {
  return useQuery({
    queryKey: ['user', username, 'likes'],
    queryFn: async () => {
      const res = await axios.get(`${baseUrl}/api/users/${username}/likes`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data.data.posts; 
    },
    enabled: !!username && !!token,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
}


export async function searchUsers(query: string, page = 1, limit = 20): Promise<SearchUser[]> {
  if (!query) return [];
  const res = await axios.get<SearchResponse>(
    `${baseUrl}/api/users/search?q=${query}&page=${page}&limit=${limit}`
  );
  return res.data.data.users;
}