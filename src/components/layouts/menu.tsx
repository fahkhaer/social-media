import { Icon } from '@iconify/react';
import { Badge } from '../ui/badge';

function Menu() {
  return (
    <div className='flex-center fixed bottom-4 gap-[45px] rounded-full md:w-[360px]'>
      {/* home */}
      <div className='place-items-center'>
        <Icon icon='solar:home-2-bold' className='text-primary-500 size-6' />
        <span className='text-md-bold text-primary-500'>Home</span>
      </div>
      {/* add */}
      <Badge className='size-12'>
        <Icon
          color='text-primary-500'
          icon='ic:round-plus'
          width='24'
          height='24'
        />{' '}
      </Badge>
      {/* profile */}
      <div className='place-items-center'>
        <Icon
          icon='fluent:person-16-filled'
          color='text-primary-500'
          width='24'
          height='24'
        />
        <span className='text-md-bold'>Profile</span>
      </div>
    </div>
  );
}

export default Menu;
