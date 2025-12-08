'use client';

import { useState, useEffect } from 'react';
import {
  Command,
  CommandInput,
  CommandList,
  CommandItem,
} from '@/src/components/ui/command';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/src/components/ui/avatar';
import Link from 'next/link';
import Image from 'next/image';
import { Search } from 'lucide-react';
import { useDebounce } from '@/src/hooks/useDebounce';
import { SearchUser } from '@/src/types/profile';
import { searchUsers } from '@/src/api/profile';
import { User } from '../ui/user';
import { useAppSelector } from '@/src/redux/store';
import { Icon } from '@iconify/react';
import { Badge } from '../ui/badge';

export default function Navbar() {
  const user = useAppSelector((state) => state.auth.user);

  // Search state
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 200);
  const [results, setResults] = useState<SearchUser[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!debouncedQuery) {
      setResults([]);
      setLoading(false);
      return;
    }

    const fetchUsers = async () => {
      setLoading(true);
      try {
        const users = await searchUsers(debouncedQuery, 1, 20);
        setResults(users);
      } catch (err) {
        console.error(err);
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [debouncedQuery]);

  return (
    <div className='font-quicksand mb-10 flex h-20 items-center justify-between border-b border-neutral-900 py-4 md:px-[120px]'>
      {/* Logo */}
      <Link href={'/'}>
        <div className='flex h-9 w-fit items-center gap-4'>
          <Image width={30} height={30} src='/icons/logo.png' alt='logo-text' />
          <p className='display-xs-bold'>Sociality</p>
        </div>
      </Link>

      {/* Search bar */}
      <div className='relative hidden lg:block'>
        <Command className='h-12 justify-center gap-2 rounded-full border border-neutral-900 bg-neutral-950 px-4 py-2 md:min-w-[491px]'>
          <CommandInput
            className='text-sm text-neutral-600'
            placeholder='Search'
            value={query}
            onValueChange={(val: string) => setQuery(val)}
          />
          {results.length > 0 && (
            <CommandList className='absolute top-full left-0 z-50 mt-1 max-h-64 w-full overflow-auto rounded-md border border-neutral-900 bg-neutral-950 shadow-lg'>
              {loading && (
                <p className='p-2 text-sm text-neutral-400'>Loading...</p>
              )}
              {!loading &&
                results.map((u) => (
                  <CommandItem key={u.id}>
                    <Link
                      href={`/my-profile/${u.username}`}
                      className='flex w-full items-center gap-3'
                    >
                      <Avatar>
                        {u.avatarUrl ? (
                          <AvatarImage src={u.avatarUrl} />
                        ) : (
                          <AvatarFallback>{u.name[0]}</AvatarFallback>
                        )}
                      </Avatar>
                      <div className='flex flex-col'>
                        <span className='text-sm-bold'>{u.name}</span>
                        <span className='text-xs text-neutral-400'>
                          @{u.username}
                        </span>
                      </div>
                    </Link>
                  </CommandItem>
                ))}
              {!loading && results.length === 0 && (
                <p className='p-2 text-sm text-neutral-400'>No users found</p>
              )}
            </CommandList>
          )}
        </Command>
      </div>

      {/* Right icons: search (mobile) + profile */}
      <div className='flex items-center gap-6'>
        <Search className='block text-neutral-500 lg:hidden' />
        {user ? (
          <Link
            href={`/my-profile/${user.username}`}
            className='relative flex items-center gap-2'
          >
            <Avatar>
              {user.avatarUrl ? (
                <AvatarImage src={user.avatarUrl} />
              ) : (
                <AvatarFallback>{user.name[0]}</AvatarFallback>
              )}
            </Avatar>
            <span className='text-md-bold hidden lg:block'>
              {user.username}
            </span>
          </Link>
        ) : (
          <Link href='/login'>
            <Avatar>
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
          </Link>
        )}
      </div>
    </div>
  );
}
