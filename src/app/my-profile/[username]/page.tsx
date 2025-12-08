'use client';

import { useParams } from 'next/navigation';
import { getProfile } from '@/src/api/profile';
import { token } from '../../config';
import MyProfileComponent from '@/src/components/layouts/myProfileComponent';
import Navbar from '@/src/components/layouts/navbar';

function MyProfile() {
  const params = useParams();
  const usernameParam = params.username;

  if (!usernameParam || Array.isArray(usernameParam)) {
    return <p>Invalid username</p>;
  }

  const username = usernameParam;
  const { data: profile, isLoading, isError } = getProfile(username, token);

  if (isLoading) return <p>Loading profile...</p>;
  if (isError) return <p>Failed to load profile</p>;
  if (!profile) return <p>Profile not found</p>;

  return (
    <>
      <Navbar />
      <div className='custom-container md:w-[812px]'>
        {/* Component profil user */}
        <MyProfileComponent profile={profile} />
      </div>
    </>
  );
}

export default MyProfile;

type StatsProps = {
  post: number;
  followers: number;
  following: number;
  likes: number;
};

export function Stats({ post, followers, following, likes }: StatsProps) {
  return (
    <div className='items-left my-4 flex w-full flex-row divide-x divide-neutral-900'>
      {Object.entries({ post, followers, following, likes }).map(
        ([key, value]) => (
          <div key={key} className='flex-1 px-5 text-center first:pl-0 md:pr-9'>
            <p className='text-xl-bold'>{value}</p>
            <p className='text-md-regular text-neutral-400'>
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </p>
          </div>
        )
      )}
    </div>
  );
}
