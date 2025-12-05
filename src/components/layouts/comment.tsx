import React from 'react';
import { User } from '../ui/user';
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
import { Insight } from '../ui/insight';

function Comment() {
  return (
    <div className='flex w-full'>
      <Image
        src='/images/images.png'
        alt='post-image'
        width={720}
        height={720}
      />
      <div className='relative space-y-4 p-5 md:w-[480px]'>
        <User
          name='John Doe'
          desc='1 Minute Ago'
          className='h-auto'
          avatarClassName='h-10 w-10'
          right={<Ellipsis />}
          bottom={
            <p className='text-sm-regular'>
              Creating unforgettable moments with my favorite person! 📸✨ Every
              laugh, every little adventure, every quiet moment together feels
              like magic. You make ordinary days feel extraordinary, and Im so
              grateful to share this journey with you. Lets keep cherishing
              every second, because with you, time always feels too short. 💕
            </p>
          }
        />
        <hr className='w-full border border-neutral-900' />

        <div className='text-md-bold mb-4'>Comments</div>

        {/* no comment */}
        <div className='place-items-center md:pt-[62px]'>
          <p className='text-md-bold'>No Comments yet</p>
          <p className='text-sm-regular text-neutral-400'>
            Start the conversation
          </p>
        </div>

        {/* available */}

        {/* <User
        name='Alexander'
        desc='1 Minute Ago'
        bottom={<p> This is the kind of love everyone dreams about ✨</p>}
      />
      <User
        name='Alexander'
        desc='1 Minute Ago'
        bottom={<p> This is the kind of love everyone dreams about ✨</p>}
      /> */}

        {/* reply comment section */}
        <div className='absolute bottom-0 w-full space-y-4'>
          <Insight />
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
                {/* <p className='text-md-medium'>Really Good Photo 🥰</p> */}
                <input
                  type='text'
                  name='comment'
                  id='comment'
                  placeholder='Add Comment'
                  className='text-md-medium text-neutral-600'
                />
                {/* <span className='text-md-bold text-primary-500'> Post </span> */}
                <span className='text-md-bold text-neutral-600'> Post </span>
              </>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Comment;
