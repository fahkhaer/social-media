'use client';
import { ToggleGroup, ToggleGroupItem } from '@/src/components/ui/toggle-group';
import { Icon } from '@iconify/react';
import { useState } from 'react';

export function Insight() {
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <ToggleGroup
      type='multiple'
      value={selected}
      onValueChange={setSelected}
      className='flex w-full justify-between'
    >
      <div className='flex'>
        {/* Like */}
        <ToggleGroupItem
          value='like'
          aria-label='Toggle like'
          className='flex items-center gap-2 data-[state=on]:!text-[#B41759]'
        >
          <Icon
            icon={
              selected.includes('like')
                ? 'icon-park-solid:like'
                : 'icon-park-outline:like'
            }
            width='24'
            height='24'
            color={selected.includes('like') ? '#B41759' : '#FDFDFD'}
          />
          <span className='text-md-semibold'>20</span>
        </ToggleGroupItem>

        {/* Comment */}
        <ToggleGroupItem
          value='comment'
          aria-label='Toggle comment'
          className='flex items-center gap-2'
        >
          <Icon
            icon='solar:chat-dots-linear'
            width='24'
            height='24'
            color='#FDFDFD'
          />
          <span className='text-md-semibold'>20</span>
        </ToggleGroupItem>

        {/* Share */}
        <ToggleGroupItem
          value='share'
          aria-label='Toggle share'
          className='flex items-center gap-2'
        >
          <Icon
            icon='gravity-ui:paper-plane'
            width='24'
            height='24'
            color='#FDFDFD'
          />
          <span className='text-md-semibold'>20</span>
        </ToggleGroupItem>
      </div>

      {/* Bookmark */}
      <ToggleGroupItem
        value='bookmark'
        aria-label='Toggle bookmark'
        className='items-center'
      >
        <Icon
          icon={
            selected.includes('bookmark')
              ? 'material-symbols:bookmark-rounded'
              : 'material-symbols:bookmark-outline-rounded'
          }
          width='24'
          height='24'
          color='#FDFDFD'
        />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
