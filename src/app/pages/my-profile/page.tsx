import { AspectRatio } from '@radix-ui/react-aspect-ratio';

import { Icon } from '@iconify/react';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/src/components/ui/tabs';
import { User } from '../../../components/ui/user';
import { Badge } from '../../../components/ui/badge';

const posts = [
  '/images/images.png',
  '/images/images.png',
  '/images/images.png',
  '/images/images.png',
  '/images/images.png',
];

function MyProfile() {
  return (
    <div className='custom-container md:w-[812px]'>
      <User
        name='John'
        desc='johndoe'
        right={
          <div className='flex gap-3'>
            <Badge
              variant='outline'
              className='text-md-bold h-12 p-2 md:w-[130px]'
            >
              Edit Profile{' '}
            </Badge>
            <Badge
              variant='outline'
              className='text-md-bold h-12 rounded-full p-2'
            >
              {' '}
              <Icon
                icon='gravity-ui:paper-plane'
                className='border-0.5'
                width='24'
                height='24'
                color='#FDFDFD'
              />{' '}
            </Badge>
          </div>
        }
        bottom={
          <p className='text-md-regular mt-3'>
            Creating unforgettable moments with my favorite person! 📸✨ Let's
            cherish every second together!
          </p>
        }
      />
      <Stats post={50} followers={100} following={43} likes={567} />{' '}
      {/* feeds */}
      <Tabs defaultValue='gallery'>
        <TabsList className='w-full'>
          <TabsTrigger value='gallery'>
            <Icon icon='mingcute:grid-2-fill' width='24' height='24' />
            Gallery
          </TabsTrigger>
          <TabsTrigger value='saved'>
            <Icon
              icon={'material-symbols:bookmark-outline-rounded'}
              width='24'
              height='24'
              color='#FDFDFD'
            />
            Saved
          </TabsTrigger>

          {/* friends profil only*/}

          {/* <TabsTrigger value='saved'>
            <Icon
              icon={'icon-park-outline:like'}
              width='24'
              height='24'
              color='#FDFDFD'
            />
            Liked
          </TabsTrigger> */}
        </TabsList>

        <TabsContent value='gallery'>
          <div className='grid grid-cols-3 gap-1'>
            {posts.map((src, i) => (
              <AspectRatio key={i} ratio={1 / 1}>
                <img
                  src={src}
                  alt={`post-${i}`}
                  className='h-full w-full object-cover'
                />
              </AspectRatio>
            ))}
          </div>{' '}
        </TabsContent>
        <TabsContent value='saved'>
          {' '}
          <div className='grid grid-cols-3 gap-1'>
            {posts.map((src, i) => (
              <AspectRatio key={i} ratio={1 / 1}>
                <img
                  src={src}
                  alt={`post-${i}`}
                  className='h-full w-full object-cover'
                />
              </AspectRatio>
            ))}
          </div>{' '}
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default MyProfile;

type StatsProps = {
  post: number;
  followers: number;
  following: number;
  likes: number;
  [key: string]: number;
};

const Stats = (props: StatsProps) => {
  return (
    <div className='items-left my-4 flex w-full flex-row divide-x divide-neutral-900'>
      {Object.entries(props).map(([key, value]) => (
        <div
          key={key}
          className='flex-1 px-5 text-center first:pl-0 max-md:w-full max-md:py-5 max-md:last:pb-0 md:pr-9'
        >
          <p className='text-xl-bold'>{value}</p>
          <p className='text-md-regular text-neutral-400'>
            {key.charAt(0).toUpperCase() + key.slice(1)}
          </p>
        </div>
      ))}
    </div>
  );
};
