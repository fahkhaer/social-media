import { Icon } from '@iconify/react';
import { Badge } from '../ui/badge';
import Link from 'next/link';

function Menu() {
  return (
    <div className='fixed bottom-4 flex h-20 items-center justify-evenly gap-[45px] rounded-full border border-neutral-900 bg-neutral-950 md:w-[360px]'>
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
      <Link href={'pages/my-profile'}>
        <div className='place-items-center'>
          <Icon
            icon='fluent:person-16-filled'
            color='text-primary-500'
            width='24'
            height='24'
          />
          <span className='text-md-bold'>Profile</span>
        </div>
      </Link>
    </div>
  );
}

export default Menu;
