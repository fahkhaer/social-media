'use client';

import Image from 'next/image';
import { Icon } from '@iconify/react';
import { User } from '@/src/components/ui/user';
import { Insight } from '@/src/components/ui/insight';
import { GetFeed } from '@/src/api/feed/feed';
import { FeedItem } from '@/src/types/feed';
import { getLikes } from '@/src/api/feed/like';
import TimeAgo from '@/src/utils/timeago';
import ShowMoreText from '../ui/show-more';
import { Dialog, DialogContent, DialogTrigger } from '../ui/dialog';
import Likes from './likes';
import { token } from '@/src/app/config';
import DetailPostContent from './detailPostContent';

function PostCard() {
  const { data, isLoading, isError } = GetFeed();

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading feed</div>;

  const feeds = data?.items;

  return (
    <div className='space-y-6'>
      {feeds?.map((item: FeedItem) => (
        <div key={item.id} className='space-y-3'>
          {/* User info */}
          <User
            name={item.author.name}
            desc={item.author.username}
            avatar={item.author.avatarUrl}
            username={item.author.username} // ini bikin link ke /profile/[username]
          />

          {/* Image */}
          <Dialog>
            <DialogTrigger asChild>
              <Image
                src={item.imageUrl}
                alt='post-image'
                width={600}
                height={600}
                className='cursor-pointer rounded-md'
              />
            </DialogTrigger>

            <DialogContent className='mt-5 h-[85vh] max-w-none md:w-[1200px]'>
              <DetailPostContent postId={item.id} token={token} />
            </DialogContent>
          </Dialog>

          {/* Insight */}
          <Insight
            likeCount={item.likeCount}
            commentCount={item.commentCount}
            likedByMe={item.likedByMe}
          />

          {/* Caption */}
          <div className='md:w-[526px]'>
            <span className='text-md-bold'>{item.author.name}</span>
            <ShowMoreText text={item.caption || ''} limit={80} />
          </div>

          {/* Likes dialog */}
          {item.likeCount > 0 && (
            <Dialog>
              <DialogTrigger>
                <span className='text-sm-bold text-neutral-400'>
                  {item.likeCount} Liked
                </span>
              </DialogTrigger>
              <DialogContent className='w-[90vw] max-w-none p-4 md:w-[600px]'>
                <Likes postId={item.id} />
              </DialogContent>
            </Dialog>
          )}
        </div>
      ))}
    </div>
  );
}

export default PostCard;
