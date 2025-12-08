'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { baseUrl, token } from '@/src/app/config';
import { id } from 'zod/v4/locales';
import { LikesData, LikesResponse } from '@/src/types/likes';

export function getLikes(id: number, token: string, page = 1, limit = 20) {
  return useQuery<LikesData>({
    queryKey: ['likes', id, page, limit],
    queryFn: async () => {
      const res = await axios.get<LikesResponse>(
        `${baseUrl}/api/posts/${id}/likes`,
        {
          headers: { Authorization: `Bearer ${token}` },
          params: { page, limit },
        }
      );
      console.log('apaya', res.data.data);

      return res.data.data;
    },
    enabled: !!id && !!token,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });
}

export function useLike(postId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const res = await axios.post(
        `${baseUrl}/api/posts/${id}/like`,
        {}, // <-- body kosong
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log(res);

      return res.data.data;
    },
  });
}
