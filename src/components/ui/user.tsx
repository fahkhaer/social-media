'use client';

import Link from 'next/link';
import { Avatar, AvatarImage } from '@radix-ui/react-avatar';
import { Icon } from '@iconify/react';
import { cn } from '@/src/lib/utils';

interface UserProps {
  name?: string;
  desc?: React.ReactNode;
  avatar?: string | null;
  right?: React.ReactNode;
  bottom?: React.ReactNode;
  username?: string;
  className?: string;
  avatarClassName?: string;
}

export function User({
  name,
  desc,
  avatar,
  right,
  bottom,
  username,
  className,
  avatarClassName,
}: UserProps) {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <div
        className={cn(
          'flex h-14 items-center',
          right && 'w-full justify-between'
        )}
      >
        <Link
          href={username ? `/my-profile/${username}` : '#'}
          className='flex items-center gap-3'
        >
          <Avatar className={cn('size-16', avatarClassName)}>
            {avatar ? (
              <AvatarImage src={avatar} className='rounded-full object-cover' />
            ) : (
              <Icon
                icon='iconamoon:profile-circle-thin'
                className='h-full w-full text-neutral-50'
              />
            )}
          </Avatar>
          <div>
            <p className='text-md-bold text-neutral-25'>{name}</p>
            <p className='text-sm-regular text-neutral-400'>{desc}</p>
          </div>
        </Link>
        {right && <div className='flex items-center'>{right}</div>}
      </div>
      {bottom && <div>{bottom}</div>}
    </div>
  );
}
