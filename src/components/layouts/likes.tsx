import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/src/components/ui/dialog';
import { Badge } from '../ui/badge';
import { Icon } from '@iconify/react';
import { User } from '../ui/user';

function Likes() {
  return (
    <>
      <Dialog>
        <DialogTrigger>Love</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className='text-xl-bold text-left'>Likes</DialogTitle>
          </DialogHeader>

          <DialogDescription>
            {/* user with following */}
            <User
              name='John Doe'
              desc='johndoe'
              avatarClassName='h-12'
              className='h-14'
              right={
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
              }
            />
            {/* user with follow */}
            <User
              avatarClassName='h-12'
              className='h-14'
              name='John Doe'
              desc='johndoe'
              right={
                <Badge className='flex-center flex h-10 w-[93px] gap-2 px-4 py-2'>
                  <span className='text-sm-bold'>Follow</span>
                </Badge>
              }
            />
          </DialogDescription>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default Likes;
