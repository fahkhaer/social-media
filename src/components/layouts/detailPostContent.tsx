'use client';

import Image from 'next/image';
import { User } from '../ui/user';
import TimeAgo from '@/src/utils/timeago';
import ShowMoreText from '../ui/show-more';
import { Insight } from '../ui/insight';
import { useDetailPost } from '@/src/api/feed/feed';
import { getComment } from '@/src/api/feed/comment';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { Icon } from '@iconify/react';

interface DetailPostContentProps {
  postId: number;
  token: string;
}

export default function DetailPostContent({ postId, token }: DetailPostContentProps) {
  const { data: post, isLoading: postLoading, error: postError } = useDetailPost(postId, token);
  const { data: commentData, isLoading: commentLoading, isError: commentError } = getComment(postId, token);

  if (postLoading) return <p>Loading post...</p>;
  if (postError) return <p>{(postError as Error).message}</p>;
  if (!post) return <p>Post not found</p>;
  if (commentLoading) return <p>Loading comments...</p>;
  if (commentError) return <p>Failed to load comments</p>;

  return (
    <div className='flex flex-col md:flex-row gap-4 max-h-[80vh]'>
      <div className='w-full md:w-[720px] shrink-0'>
        <Image src={post.imageUrl} alt='post-image' width={720} height={720} className='h-auto w-full rounded-md object-cover' />
      </div>

      <div className='flex flex-1 flex-col gap-4 overflow-y-auto md:w-[480px]'>
        <User
          name={post.author.username}
          desc={<TimeAgo date={post.createdAt} />}
          avatar={post.author.avatarUrl}
          username={post.author.username}
          bottom={<ShowMoreText text={post.caption || ''} limit={80} />}
        />

        <Insight likeCount={post.likeCount} commentCount={post.commentCount} likedByMe={post.likedByMe} />

        <div className='space-y-4 flex-1 overflow-y-auto'>
          {post.commentCount > 0 ? commentData?.comments.map(comment => (
            <User
              key={comment.id}
              name={comment.author.username}
              desc={<TimeAgo date={comment.createdAt} />}
              avatar={comment.author.avatarUrl}
              bottom={<ShowMoreText text={comment.text} limit={100} />}
            />
          )) : (
            <p className='text-center py-8 text-neutral-400'>No comments yet</p>
          )}
        </div>

        {/* Reply comment section */}
        <div className='flex flex-col gap-2'>
          <div className='flex items-center gap-2'>
            <DropdownMenu>
              <DropdownMenuTrigger>
                <div className='rounded-xl border border-neutral-900 p-4'>
                  <Icon icon='lucide:smile' width={24} height={24} />
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                side='bottom'
                align='start'
                sideOffset={8}
                className='border-neutral-900 bg-neutral-950 text-2xl md:h-[152px] md:w-[210px]'
              >
                <DropdownMenuGroup className='flex'>
                  <DropdownMenuItem>😀</DropdownMenuItem>
                  <DropdownMenuItem>😅</DropdownMenuItem>
                  <DropdownMenuItem>🥰</DropdownMenuItem>
                  <DropdownMenuItem>😇</DropdownMenuItem>
                  <DropdownMenuItem>🙂</DropdownMenuItem>
                  <DropdownMenuItem>😋</DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuGroup className='flex'>
                  <DropdownMenuItem>🤪</DropdownMenuItem>
                  <DropdownMenuItem>🤐</DropdownMenuItem>
                  <DropdownMenuItem>😏</DropdownMenuItem>
                  <DropdownMenuItem>🤗</DropdownMenuItem>
                  <DropdownMenuItem>😪</DropdownMenuItem>
                  <DropdownMenuItem>🙄</DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuGroup className='flex'>
                  <DropdownMenuItem>🤫</DropdownMenuItem>
                  <DropdownMenuItem>😴</DropdownMenuItem>
                  <DropdownMenuItem>🥵</DropdownMenuItem>
                  <DropdownMenuItem>😫</DropdownMenuItem>
                  <DropdownMenuItem>😭</DropdownMenuItem>
                  <DropdownMenuItem>😱</DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            <div className='flex w-fit justify-between rounded-xl border border-neutral-900 p-4'>
              <input
                type='text'
                name='comment'
                id='comment'
                placeholder='Add Comment'
                className='text-md-medium w-full text-neutral-600'
              />
              <span className='text-md-bold ml-2 text-neutral-500'>Post</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
