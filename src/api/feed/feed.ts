import axios from 'axios';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { baseUrl, token } from '@/src/app/config';
import { FeedItem } from '@/src/types/feed';

export function GetFeed() {
  return useQuery({
    queryKey: ['feed'],
    queryFn: async () => {
      try {
        const res = await axios.get(`${baseUrl}/api/feed`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        return res.data.data;
      } catch (error: any) {
        throw new Error(
          error?.response?.data?.message || 'Failed to fetch feed'
        );
      }
    },
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });
}

export function useDetailPost(id: number, token: string) {
  return useQuery<FeedItem>({
    queryKey: ['detail', id],
    queryFn: async () => {
      const res = await axios.get(`${baseUrl}/api/posts/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data.data;
    },
    enabled: !!id && !!token,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });
}

export function UseAddPost() {
  return useMutation({
    mutationFn: async (body: { image: File; caption: string }) => {
      const formData = new FormData();
      formData.append('image', body.image);
      formData.append('caption', body.caption);

      console.log('j');

      const res = await axios.post(`${baseUrl}/api/posts`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });

      return res.data.data;
    },
    onSuccess: (data) => {
      console.log('SUCCESS =>', data);
    },
    onError: (error: any) => {
      console.log('ERROR =>', error.response?.data || error.message);
    },
  });
}

export function useDeletePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (postId: number) => {
      const res = await axios.delete(`${baseUrl}/api/posts/${postId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data.data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
}
