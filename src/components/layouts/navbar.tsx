import { Command, CommandInput } from '@/src/components/ui/command';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/src/components/ui/avatar';
import { Search } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

function Navbar() {
  return (
    <div className='font-quicksand flex border-b py-4 mb-10 h-20 items-center justify-between border-neutral-900 md:px-[120px]'>
      <Link href={'/'}>
        <div className='flex h-9 w-fit items-center gap-4'>
          <Image width={30} height={30} src='/icons/logo.png' alt='logo-text' />
          <p className='display-xs-bold items-center'>Sociality </p>
        </div>
      </Link>

      {/* SEARCH BAR */}
      <div className='hidden lg:block'>
        <Command className='h-12 justify-center gap-2 rounded-full border border-neutral-900 bg-neutral-950 px-4 py-2 md:min-w-[491px]'>
          <CommandInput
            className='text-sm text-neutral-600'
            placeholder='Search'
          />
        </Command>
      </div>

      {/* ICONS */}
      <div className='flex items-center gap-6'>
        <Search className='block text-neutral-500 lg:hidden' />

        <div className='flex items-center gap-3'>
          <Link href='/user' className='flex items-center gap-4'>
            <Avatar>
              <AvatarImage src='https://github.com/shadcn.png' />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <p className='text-md-bold hidden lg:block'>John Doe</p>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
