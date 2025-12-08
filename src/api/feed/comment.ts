import { baseUrl } from '@/src/app/config';
import { CommentData, CommentResponse } from '@/src/types/comment';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

export function getComment(id: number, token: string, page = 1, limit = 10) {
  return useQuery<CommentData>({
    queryKey: ['comments', id, page, limit],
    queryFn: async () => {
      const res = await axios.get<CommentResponse>(
        `${baseUrl}/api/posts/${id}/comments`,
        {
          headers: { Authorization: `Bearer ${token}` },
          params: { page, limit },
        }
      );
      
      return res.data.data;
    },
    enabled: !!id && !!token,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });
}


export async function createComment(postId: number, text: string) {
  const token = localStorage.getItem('token');

  const res = await axios.post(
    `${baseUrl}/api/posts/${postId}/comments`,
    { text },
    {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    }
  );

  return res.data.data;
}