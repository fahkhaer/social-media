import { Icon } from '@iconify/react';

function Insight() {
  return (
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
  );
}

export default Insight;
