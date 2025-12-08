'use client';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/src/components/ui/form';
import { Textarea } from '@/src/components/ui/textarea';
import { Input } from '@/src/components/ui/input';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import z from 'zod';
import { Avatar, AvatarFallback, AvatarImage } from '@radix-ui/react-avatar';
import { Button } from '@/src/components/ui/button';

const usernameRegex =
  /^(?!.*[_.]{2})[a-zA-Z0-9](?:[a-zA-Z0-9._]{1,18}[a-zA-Z0-9])$/;


const formSchema = z.object({
  name: z.string().min(2),
  username: z.string().min(3).max(20).regex(usernameRegex),
  email: z.string().email(),
  phone: z.string().min(10).max(14),
  bio: z.string().max(150).optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function EditProfile() {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      username: '',
      email: '',
      phone: '',
      bio: '',
    },
  });

  function onSubmit(values: FormValues) {
    console.log(values);
  }

  return (
    <section className='mx-auto w-full max-w-[700px] space-y-10 py-10'>
      {/* Header */}
      <div className='flex items-center gap-4'>
        <Link href={'/admin'}>
          <ArrowLeft className='size-7' />
        </Link>
        <span className='display-xs-bold'>Edit Profile</span>
      </div>

      <div className='flex gap-10'>
        {/* Profile Photo */}
        <div className='flex flex-col items-center'>
          <Avatar className='size-[130px]'>
            <AvatarImage src='https://github.com/shadcn.png' />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>

          <Button type='button' variant='outline' className='mt-4'>
            Change Photo
          </Button>
        </div>

        {/* Form */}
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className='flex-1 space-y-5'
          >
            {/* NAME */}
            <FormField
              control={form.control}
              name='name'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder='Enter your name' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* USERNAME */}
            <FormField
              control={form.control}
              name='username'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username</FormLabel>
                  <FormControl>
                    <Input placeholder='Enter your username' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* EMAIL */}
            <FormField
              control={form.control}
              name='email'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder='Enter your email' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* PHONE */}
            <FormField
              control={form.control}
              name='phone'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone</FormLabel>
                  <FormControl>
                    <Input placeholder='Enter your phone number' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* BIO */}
            <FormField
              control={form.control}
              name='bio'
              render={({ field, fieldState }) => (
                <FormItem>
                  <FormLabel>Bio</FormLabel>
                  <FormControl>
                    <div className='relative'>
                      <Textarea
                        {...field}
                        placeholder='Describe yourself...'
                        maxLength={150}
                        onInput={(e) => {
                          const target = e.target as HTMLTextAreaElement;
                          target.style.height = 'auto';
                          target.style.height = `${target.scrollHeight}px`;
                          field.onChange(target.value);
                        }}
                        className={`min-h-[101px] resize-none rounded-xl px-4 py-2 pr-12 ${
                          fieldState.invalid
                            ? 'border-destructive focus-visible:ring-destructive'
                            : ''
                        }`}
                      />

                      {/* Character Counter */}
                      <span className='text-muted-foreground absolute right-4 bottom-2 text-xs'>
                        {field.value?.length || 0}/150
                      </span>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* ACTION */}
            <Button type='submit' className='w-full'>
              Save Changes
            </Button>
          </form>
        </Form>
      </div>
    </section>
  );
}
