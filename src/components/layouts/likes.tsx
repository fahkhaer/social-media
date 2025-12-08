import { Badge } from '../ui/badge';
import { Icon } from '@iconify/react';
import { User } from '../ui/user';
import { getLikes } from '@/src/api/feed/like';
import { token } from '@/src/app/config';

interface LikesProps {
  postId: number;
}

function Likes({ postId }: LikesProps) {
  const {
    data: likesData,
    isLoading: likesLoading,
    isError: likesError,
  } = getLikes(postId, token);

  if (likesLoading) return <p>Loading likes...</p>;
  if (likesError) return <p>Failed to load likes</p>;
  console.log('likesData:', likesData);

  return (
    <>
      {likesData?.users.map((user) => (
        <User
          key={user.id}
          avatar={user.avatarUrl || undefined}
          name={user.name}
          desc={user.username}
          right={
            user.isFollowedByMe ? (
              <Badge
                variant='outline'
                className='flex-center flex h-10 w-[127px] gap-2 px-4 py-2'
              >
                <Icon
                  icon='material-symbols:check-circle-outline-rounded'
                  width='20'
                  height='20'
                />
                <span className='text-sm-bold'>Following</span>
              </Badge>
            ) : (
              <Badge className='flex-center flex h-10 w-[93px] gap-2 px-4 py-2'>
                <span className='text-sm-bold'>Follow</span>
              </Badge>
            )
          }
        />
      ))}
    </>
  );
}

export default Likes;
