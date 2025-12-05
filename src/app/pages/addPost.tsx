'use client';

import { Textarea } from '@/src/components/ui/textarea';

import { ArrowLeft, CloudUpload, Trash, Trash2Icon, X } from 'lucide-react';
import Link from 'next/link';

import { Icon } from '@iconify/react';
import { Alert, AlertTitle } from '@/src/components/ui/alert';
import { Badge } from '@/src/components/ui/badge';
import { Button } from '@/src/components/ui/button';

function AddPost() {
  return (
    <section className='py-10'>
      <form className='mx-auto w-full max-w-[592px] space-y-4'>
        <div className='flex items-center gap-4'>
          <Link href={'/admin'}>
            <ArrowLeft className='size-8' />
          </Link>
          <span className='display-xs-bold flex items-center gap-2'>
            Add Post
          </span>
        </div>

        <div className='space-y-6'>
          <div>
            <label className='text-sm-bold mb-1 block'>Photo</label>

            <label
              htmlFor='cover'
              className='flex w-full cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-neutral-900 px-6 py-4'
            >
              <div className='rounded-md border border-neutral-900 p-2'>
                <CloudUpload size={40} />
              </div>
              <p className='text-sm-semibold text-neutral-600'>
                <span className='text-sm-bold text-primary-500'>
                  Click to upload
                </span>{' '}
                or drag and drop
              </p>
              <p className='text-sm-semibold text-neutral-600'>
                PNG or JPG (max. 5mb)
              </p>
            </label>

            <input id='photo' type='file' accept='image/*' className='hidden' />

            {/* button custom */}
            <div className='flex-center gap-3 pt-3'>
              <Badge variant='secondary'>
                <Icon
                  icon='fluent:arrow-upload-16-regular'
                  width='20'
                  height='20'
                />
                Change Image
              </Badge>
              <Badge variant='destructive'>
                <Trash2Icon className='size-5' />
                Delete Image
              </Badge>
            </div>

            {/* alert notif */}
            {/* Success Alert */}
            <Alert className='fixed top-0 right-[120px] w-[291px] rounded-md bg-[#079455] text-white'>
              <AlertTitle className='flex h-auto w-full items-center justify-between'>
                <p className='text-sm-semibold'>Success Post</p>
                <X className='size-4 cursor-pointer' />
              </AlertTitle>
            </Alert>

            {/* Error Alert */}
            <Alert className='fixed top-20 right-[120px] w-[291px] rounded-md bg-red-700 text-white'>
              <AlertTitle className='flex w-full items-center justify-between'>
                <p className='text-sm-semibold'>Something went wrong!</p>
                <X className='size-4 cursor-pointer' />
              </AlertTitle>
            </Alert>
          </div>
          {/* Caption */}
          <div>
            <label className='text-sm-bold mb-1 block'>Caption</label>
            <Textarea
              placeholder='Create your caption'
              className='resize-none rounded-xl border-neutral-900 px-4 py-2 md:h-[101px]'
            />
          </div>

          <Button className='h-12 w-full'>
            <span className='text-md-bold'> Share </span>
          </Button>
        </div>
      </form>
    </section>
  );
}

export default AddPost;
