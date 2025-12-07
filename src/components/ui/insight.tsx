'use client';

import { ToggleGroup, ToggleGroupItem } from '@/src/components/ui/toggle-group';
import { Icon } from '@iconify/react';
import { useState } from 'react';
import { Dialog, DialogContent, DialogTrigger } from './dialog';

interface InsightProps {
  likeCount?: number;
  commentCount?: number;
  shareCount?: number;
  onLike?: () => void;
  onComment?: () => void;
  onShare?: () => void;
  onBookmark?: () => void;
  selectedItems?: string[]; // optional control from outside
  likedByMe?: boolean; // initial like state
  bookmarkedByMe?: boolean; // initial bookmark state
}

export function Insight({
  likeCount = 0,
  commentCount = 0,
  shareCount = 0,
  onLike,
  onComment,
  onShare,
  onBookmark,
  selectedItems: externalSelected,
  likedByMe = false,
  bookmarkedByMe = false,
}: InsightProps) {
  const initialSelected = externalSelected || [
    ...(likedByMe ? ['like'] : []),
    ...(bookmarkedByMe ? ['bookmark'] : []),
  ];

  const [selected, setSelected] = useState<string[]>(initialSelected);

  const handleToggle = (value: string) => {
    setSelected((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  return (
    <ToggleGroup
      type='multiple'
      value={selected}
      onValueChange={setSelected}
      className='flex w-full justify-between'
    >
      <div className='flex '>
        {/* Like */}
        <ToggleGroupItem
          value='like'
          aria-label='Toggle like'
          className='flex items-center gap-2 data-[state=on]:!text-[#B41759]'
          onClick={() => {
            handleToggle('like');
            onLike?.();
          }}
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
          <span className='text-md-semibold'>{likeCount}</span>
        </ToggleGroupItem>

        {/* Comment */}
        <Dialog>
          <DialogTrigger>
            <ToggleGroupItem
              value='comment'
              aria-label='Toggle comment'
              className='flex items-center gap-2'
              onClick={() => {
                handleToggle('comment');
                onComment?.();
              }}
            >
              <Icon
                icon='solar:chat-dots-linear'
                width='24'
                height='24'
                color='#FDFDFD'
              />
              <span className='text-md-semibold'>{commentCount}</span>
            </ToggleGroupItem>
          </DialogTrigger>
          <DialogContent className='max-w-lg'>
            {/* bisa insert component comment */}
          </DialogContent>
        </Dialog>

        {/* Share */}
        <ToggleGroupItem
          value='share'
          aria-label='Toggle share'
          className='flex items-center gap-2'
          onClick={() => {
            handleToggle('share');
            onShare?.();
          }}
        >
          <Icon
            icon='gravity-ui:paper-plane'
            width='24'
            height='24'
            color='#FDFDFD'
          />
          <span className='text-md-semibold'>{shareCount}</span>
        </ToggleGroupItem>
      </div>

      {/* Bookmark */}
      <ToggleGroupItem
        value='bookmark'
        aria-label='Toggle bookmark'
        className='items-center'
        onClick={() => {
          handleToggle('bookmark');
          onBookmark?.();
        }}
      >
        <Icon
          icon={
            selected.includes('bookmark')
              ? 'material-symbols:bookmark-rounded'
              : 'material-symbols:bookmark-outline-rounded'
          }
          width='24'
          height='24'
          color={selected.includes('bookmark') ? '#B41759' : '#FDFDFD'}
        />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
