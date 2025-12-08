import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createComment } from '../api/feed/comment';

export function useCreateComment(postId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (text: string) => createComment(postId, text),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', postId] });
      queryClient.invalidateQueries({ queryKey: ['postDetail', postId] });
    },
  });
}
