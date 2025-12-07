import { Avatar, AvatarImage, AvatarFallback } from '@radix-ui/react-avatar';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';
import { User } from '@/src/components/ui/user';
import { Insight } from '@/src/components/ui/insight';
import { useQuery } from '@tanstack/react-query';
import { GetFeed } from '@/src/api/feed/feed';
import { FeedItem } from '@/src/types/feed';
import { useLike } from '@/src/api/feed/like';
import TimeAgo from '@/src/utils/timeago';
import ShowMoreText from '../ui/show-more';

function PostCard() {
  const { data, isLoading, isError } = GetFeed();

  const feeds = data?.items;
  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error: </div>;

  return (
    <div className='space-y-3 md:w-[600px]'>
      {feeds?.map((item: FeedItem, i: number) => (
        <div key={i}>
          {/* user */}
          <User
            avatar={item?.author?.avatarUrl}
            name={item?.author?.name}
            desc={<TimeAgo date={item?.createdAt} />}
            className='h-16'
            avatarClassName='size-16'
          />
          {/* image */}
          <Link href={`/detail-post/${item.id}`}>
            <Image
              src={item?.imageUrl}
              alt='post-image'
              width={600}
              height={600}
            />
          </Link>
          {/* insight */}
          <Insight
            likeCount={item.likeCount}
            commentCount={item.commentCount}
            likedByMe={item.likedByMe}
          />
          {/* caption */}
          <div className='md:w-[526px]'>
            <span className='text-md-bold'>{item?.author?.name}</span>
            <ShowMoreText text={item?.caption || ''} limit={80} />
          </div>

          {/* liked */}
          {/* <Dialog>
        <DialogTrigger>
          <span className='text-sm-bold text-neutral-400'> 1 Liked</span>
        </DialogTrigger>
        <DialogContent>
          <Likes />
        </DialogContent>
      </Dialog> */}
        </div>
      ))}
    </div>
  );
}

export default PostCard;
