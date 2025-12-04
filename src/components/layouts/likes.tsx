import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/src/components/ui/dialog';
import User from '../ui/user';
import { Badge } from '../ui/badge';
import { Icon } from '@iconify/react';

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
            <div className='flex h-14 justify-between'>
              <User className='h-12' />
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
            </div>
            {/* user with following */}
            <div className='flex h-14 justify-between'>
              <User className='h-12' />
              <Badge className='flex-center flex h-10 w-[93px] gap-2 px-4 py-2'>
                <span className='text-sm-bold'>Follow</span>
              </Badge>
            </div>
          </DialogDescription>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default Likes;
