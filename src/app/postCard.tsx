import { Avatar, AvatarImage, AvatarFallback } from '@radix-ui/react-avatar';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';

function postCard() {
  return (
    <div className='space-y-3 md:w-[600px]'>
      {/* user */}
      <div className='flex h-16 items-center gap-3'>
        <Link href='/user' className='flex items-center gap-3'>
          <Avatar>
            <AvatarImage
              className='h-16 rounded-full'
              src='https://github.com/shadcn.png'
            />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <div>
            <p className='text-md-bold'>John Doe</p>
            <p className='text-sm-regular text-neutral-400'>1 Minutes Ago</p>
          </div>
        </Link>
      </div>
      {/* image */}
      <Image
        src='/images/images.png'
        alt='post-image'
        width={600}
        height={600}
      />
      {/* insight */}
      <div className='flex justify-between'>
        <div className='flex gap-4'>
          <div className='flex items-center'>
            <Icon
              icon='icon-park-solid:like' // con-park-outline:like
              width='24'
              height='24'
              color='#B41759'
            />
            <span className='text-md-semibold ml-2'>20</span>
          </div>
          <div className='flex items-center'>
            <Icon
              icon='solar:chat-dots-linear'
              width='24'
              height='24'
              color='#FDFDFD'
            />
            <span className='text-md-semibold ml-2'>20</span>
          </div>
          <div className='flex items-center'>
            <Icon
              icon='gravity-ui:paper-plane'
              className='border-0.5'
              width='24'
              height='24'
              color='#FDFDFD'
            />
            <span className='text-md-semibold ml-2'>20</span>
          </div>
        </div>

        <Icon
          icon='formkit:bookmark'
          width='24px'
          height='24px'
          color='#FDFDFD'
        />
      </div>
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

export default postCard;
