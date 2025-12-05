import { Avatar, AvatarImage, AvatarFallback } from '@radix-ui/react-avatar';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';
import { User } from '@/src/components/ui/user';
import { Insight } from '@/src/components/ui/insight';


function PostCard() {
  return (
    <div className='space-y-3 md:w-[600px]'>
      {/* user */}
      <User
        name='John Doe'
        desc='1 Minute Ago'
        className='h-16'
        avatarClassName='size-16'
      />
      {/* image */}
      <Image
        src='/images/images.png'
        alt='post-image'
        width={600}
        height={600}
      />
      {/* insight */}
      <Insight />
      {/* caption */}
      <div className='md:w-[526px]'>
        <span className='text-md-bold'>John Doe</span>
        <p className='text-md-regular'>
          Creating unforgettable moments with my favorite person! 📸✨ Let's
          cherish every second together! ...
        </p>
        <span className='text-md-semibold text-primary-500'>Show More</span>
      </div>
    </div>
  );
}

export default PostCard;
