import { Avatar, AvatarImage, AvatarFallback } from '@radix-ui/react-avatar';
import Link from 'next/link';
import React from 'react';
import { cn } from '@/src/lib/utils';

interface UserProps {
  name: string;
  desc: string;
  avatar?: string;
  right?: React.ReactNode;
  bottom?: React.ReactNode;
  className?: string;
  avatarClassName?: string;
}

export function User({
  name,
  desc,
  avatar = 'https://github.com/shadcn.png',
  right,
  bottom,
  className,
  avatarClassName,
}: UserProps) {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      {/* Top section */}
      <div
        className={cn(
          'flex h-14 items-center',
          right && 'w-full justify-between'
        )}
      >
        <Link href='/user' className='flex items-center gap-3'>
          <Avatar className={cn('size-12', avatarClassName)}>
            <AvatarImage src={avatar} className='rounded-full object-cover' />
            <AvatarFallback>{name.charAt(0)}</AvatarFallback>
          </Avatar>

          <div>
            <p className='text-md-bold text-neutral-25'>{name}</p>
            <p className='text-sm-regular text-neutral-400'>{desc}</p>
          </div>
        </Link>

        {right && <div className='flex items-center'>{right}</div>}
      </div>

      {/* Bottom section (optional) */}
      {bottom && <div>{bottom}</div>}
    </div>
  );
}
