'use client';

import { User } from '../../../components/ui/user';
import { Icon } from '@iconify/react';
import { Ellipsis } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/src/components/ui/dropdown-menu';
import Image from 'next/image';
import { Insight } from '../../../components/ui/insight';
import { useDetailPost } from '@/src/api/feed/feed';
import { token } from '../../config';
import { useParams } from 'next/navigation';
import TimeAgo from '@/src/utils/timeago';
import ShowMoreText from '@/src/components/ui/show-more';
import { getComment } from '@/src/api/feed/comment';
import { useState } from 'react';
import { useCreateComment } from '@/src/hooks/useComment';

function DetailPost() {
  const params = useParams();
  const postId = Number(params.id) ?? 0;

  const [text, setText] = useState('');
  const createComment = useCreateComment(postId);

  const handlePostComment = () => {
    if (!text.trim()) return;
    createComment.mutate(text, {
      onSuccess: () => {
        setText('');
      },
    });
  };
  const {
    data: post,
    isLoading: postLoading,
    error: postError,
  } = useDetailPost(postId, token);
  const {
    data: commentData,
    isLoading: commentLoading,
    isError: commentError,
  } = getComment(postId, token, 1, 10);

  if (postLoading) return <p>Loading post...</p>;
  if (postError) return <p>{(postError as Error).message}</p>;
  if (!post) return <p>Post not found</p>;

  if (commentLoading) return <p>Loading comments...</p>;
  if (commentError) return <p>Failed to load comments</p>;

  return (
    <div className='custom-container flex'>
      <Image src={post?.imageUrl} alt='post-image' width={720} height={720} />
      <div className='relative space-y-4 p-5 md:w-[480px]'>
        <User
          avatar={post?.author?.avatarUrl}
          name={post?.author?.username}
          desc={<TimeAgo date={post?.createdAt} />}
          className='h-auto'
          avatarClassName='h-10 w-10'
          right={<Ellipsis />}
          bottom={<ShowMoreText text={post?.caption || ''} limit={80} />}
        />
        <hr className='w-full border border-neutral-900' />

        <div className='text-md-bold mb-4'>Comments</div>

        {post.commentCount > 0 ? (
          <div className='space-y-4'>
            {commentData?.comments.map((comment) => (
              <User
                key={comment.id}
                name={comment.author.username}
                desc={<TimeAgo date={comment.createdAt} />}
                avatar={comment.author.avatarUrl}
                avatarClassName='h-8 w-8'
                bottom={<ShowMoreText text={comment.text} limit={100} />}
              />
            ))}
          </div>
        ) : (
          <div className='place-items-center md:pt-[62px]'>
            <p className='text-md-bold'>No Comments yet</p>
            <p className='text-sm-regular text-neutral-400'>
              Start the conversation
            </p>
          </div>
        )}

        {/* reply comment section */}
        <div className='absolute bottom-0 w-full space-y-4'>
          <Insight
            likeCount={post.likeCount}
            commentCount={post.commentCount}
            likedByMe={post.likedByMe}
          />
          <div className='flex h-12 items-center gap-2'>
            <DropdownMenu>
              <DropdownMenuTrigger>
                <div className='rounded-xl border border-neutral-900 p-4'>
                  <Icon icon='lucide:smile' width='24' height='24' />
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                side='bottom'
                align='start'
                sideOffset={8}
                className='border-neutral-900 bg-neutral-950 text-2xl md:h-[152px] md:w-[210px]'
              >
                <DropdownMenuGroup className='flex'>
                  <DropdownMenuItem> 😀 </DropdownMenuItem>
                  <DropdownMenuItem> 😅 </DropdownMenuItem>
                  <DropdownMenuItem> 🥰 </DropdownMenuItem>
                  <DropdownMenuItem> 😇 </DropdownMenuItem>
                  <DropdownMenuItem> 🙂 </DropdownMenuItem>
                  <DropdownMenuItem> 😋 </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuGroup className='flex'>
                  <DropdownMenuItem> 🤪 </DropdownMenuItem>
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

            <div className='flex w-full justify-between rounded-xl border border-neutral-900 p-4'>
              <>
                <input
                  type='text'
                  name='comment'
                  id='comment'
                  placeholder='Add Comment'
                  className='text-md-medium text-neutral-600'
                />
                <span className='text-md-bold text-neutral-500'> Post </span>
              </>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetailPost;
