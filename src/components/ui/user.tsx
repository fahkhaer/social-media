import { cn } from '@/src/lib/utils';
import { Avatar, AvatarImage, AvatarFallback } from '@radix-ui/react-avatar';
import Link from 'next/link';
import React from 'react';
interface UserProps {
  className?: string;
}
function User({ className }: UserProps) {
  return (
    <Link href='/user' className='flex items-center gap-3'>
      {' '}
      <Avatar>
        {' '}
        <AvatarImage
          className={cn('rounded-full', className)}
          src='https://github.com/shadcn.png'
        />{' '}
        <AvatarFallback>CN</AvatarFallback>{' '}
      </Avatar>{' '}
      <div>
        {' '}
        <p className='text-md-bold text-neutral-25'>John Doe</p>{' '}
        <p className='text-sm-regular text-neutral-400'>1 Minutes Ago</p>{' '}
      </div>{' '}
    </Link>
  );
}
export default User;
