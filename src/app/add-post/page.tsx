'use client';

import { useState } from 'react';
import { Textarea } from '@/src/components/ui/textarea';
import { ArrowLeft, CloudUpload, Trash2Icon, X } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/src/components/ui/badge';
import { Button } from '@/src/components/ui/button';
import { UseAddPost } from '@/src/api/feed/feed';

function AddPost() {
  const addPostMutation = UseAddPost();
  const [image, setImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [caption, setCaption] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImage(file);
    setPreviewUrl(URL.createObjectURL(file)); // buat preview
  };

  const handleRemoveImage = () => {
    setImage(null);
    setPreviewUrl(null);
  };
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // wajib! supaya form nggak reload halaman

    if (!image) {
      alert('Pilih gambar dulu!');
      return;
    }
    addPostMutation.mutate({
      image,
      caption,
    });
  };

  return (
    <section className='py-10'>
      <form
        onSubmit={handleSubmit}
        className='mx-auto w-full max-w-[592px] space-y-4'
      >
        <div className='flex items-center gap-4'>
          <Link href={'/admin'}>
            <ArrowLeft className='size-8' />
          </Link>
          <span className='display-xs-bold'>Add Post</span>
        </div>

        <div className='space-y-6'>
          <div>
            <label className='text-sm-bold mb-1 block'>Photo</label>

            {/* Upload area */}
            <label
              htmlFor='photo'
              className='flex w-full cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-neutral-900 px-6 py-4'
            >
              <div className='rounded-md border border-neutral-900 p-2'>
                <CloudUpload size={40} />
              </div>
              <p className='text-sm-semibold text-neutral-600'>
                <span className='text-primary-500'>Click to upload</span> or
                drag and drop
              </p>
              <p className='text-sm-semibold text-neutral-600'>
                PNG or JPG (max. 5mb)
              </p>
            </label>

            <input
              id='photo'
              type='file'
              accept='image/*'
              className='hidden'
              onChange={handleFileChange}
            />

            {/* Preview jika ada gambar */}
            {previewUrl && (
              <div className='relative mt-4'>
                <img
                  src={previewUrl}
                  className='w-full rounded-lg'
                  alt='preview'
                />
                <button
                  type='button'
                  onClick={handleRemoveImage}
                  className='absolute top-2 right-2 rounded-full bg-white p-1 shadow'
                >
                  <X />
                </button>
              </div>
            )}

            {/* Button custom */}
            {image && (
              <div className='flex-center gap-3 pt-3'>
                <Badge
                  variant='destructive'
                  onClick={handleRemoveImage}
                  className='cursor-pointer'
                >
                  <Trash2Icon className='size-5' />
                  Delete Image
                </Badge>
              </div>
            )}
          </div>

          {/* Caption */}
          <div>
            <label className='text-sm-bold mb-1 block'>Caption</label>
            <Textarea
              placeholder='Create your caption'
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className='resize-none rounded-xl border-neutral-900 px-4 py-2 md:h-[101px]'
            />
          </div>

          <Button
            type='submit'
            disabled={!image}
            className='h-12 w-full'
          >
            Share
          </Button>
        </div>
      </form>
    </section>
  );
}

export default AddPost;
