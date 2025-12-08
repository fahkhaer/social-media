import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/src/components/ui/tabs';
import { AspectRatio } from '@radix-ui/react-aspect-ratio';
import { Icon } from '@iconify/react';
import { User } from '../ui/user';
import { Stats } from '@/src/app/my-profile/[username]/page';
import { getUserLikedPosts, getUserPosts } from '@/src/api/profile';
import { useParams } from 'next/navigation';
import { token } from '@/src/app/config';
import { Dialog, DialogContent, DialogTrigger } from '../ui/dialog';
import DetailPostContent from './detailPostContent';
import { FeedItem } from '@/src/types/feed';
import Navbar from './navbar';
import { ProfileData } from '@/src/types/profile';

interface Props {
  profile: ProfileData;
}

export default function MyProfileComponent({ profile }: Props) {
  const params = useParams();
  const usernameParam = params.username;

  if (!usernameParam || Array.isArray(usernameParam)) {
    return <p>Invalid username</p>;
  }

  const username: string = usernameParam;

  const { data: posts, isLoading: postsLoading } = getUserPosts(
    username,
    token
  );
  const { data: likedPosts, isLoading: likedLoading } = getUserLikedPosts(
    username,
    token
  );

  return (
    <>
      <div className='custom-container md:w-[812px]'>
        <User
          name={profile.name}
          desc={profile.username}
          avatar={profile.avatarUrl}
          username={profile.username}
          bottom={<p className='text-md-regular mt-3'>{profile.bio}</p>}
        />
        <Stats {...profile.counts} />

        <Tabs defaultValue='gallery'>
          <TabsList className='w-full'>
            <TabsTrigger value='gallery'>
              <Icon icon='mingcute:grid-2-fill' width='24' height='24' />
              Gallery
            </TabsTrigger>
            <TabsTrigger value='liked'>
              <Icon icon='icon-park-outline:like' width='24' height='24' />
              Liked
            </TabsTrigger>
          </TabsList>

          {/* Gallery Tab */}
          <TabsContent value='gallery'>
            {postsLoading ? (
              <p>Loading posts...</p>
            ) : (
              <div className='grid grid-cols-3 gap-1'>
                {posts?.map((post: FeedItem, i: number) => (
                  <Dialog key={post.id}>
                    <DialogTrigger asChild>
                      <AspectRatio key={i} ratio={1 / 1}>
                        <img
                          src={post.imageUrl}
                          alt={`post-${i}`}
                          className='h-full w-full object-cover'
                        />
                      </AspectRatio>
                    </DialogTrigger>
                    <DialogContent className='w-[1200px]'>
                      <DetailPostContent postId={post.id} token={token} />
                    </DialogContent>
                  </Dialog>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Liked Tab */}
          <TabsContent value='liked'>
            {likedLoading ? (
              <p>Loading liked posts...</p>
            ) : likedPosts && likedPosts.length > 0 ? (
              <div className='grid grid-cols-3 gap-1'>
                {likedPosts.map((post: FeedItem, i: number) => (
                  <Dialog key={post.id}>
                    <DialogTrigger asChild>
                      <AspectRatio ratio={1 / 1}>
                        <img
                          src={post.imageUrl}
                          alt={`liked-${i}`}
                          className='h-full w-full object-cover'
                        />
                      </AspectRatio>
                    </DialogTrigger>
                    <DialogContent className='w-[1200px]'>
                      <DetailPostContent postId={post.id} token={token} />
                    </DialogContent>
                  </Dialog>
                ))}
              </div>
            ) : (
              <p>No liked posts yet</p>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
