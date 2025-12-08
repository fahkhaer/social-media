'use client';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/src/components/ui/form';
import { Input } from '@/src/components/ui/input';
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/src/components/ui/button';
import { useRegister } from '@/src/api/auth';
import Link from 'next/link';

const usernameRegex =
  /^(?!.*[_.]{2})[a-zA-Z0-9](?:[a-zA-Z0-9._]{1,18}[a-zA-Z0-9])$/;

const formSchema = z.object({
  name: z.string().min(2),
  username: z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .max(20, 'Username must be max 20 characters')
    .regex(usernameRegex, 'Invalid username format'),
  email: z.string().email(),
  phone: z.string().min(10).max(14),
  password: z.string().min(6),
  passwordconfirmation: z.string().min(6),
});
type FormValues = z.infer<typeof formSchema>;

function Register() {
  const registerMutation = useRegister();

  // SUBMIT HANDLER
  function onSubmit(values: FormValues) {
    const payload = {
      name: values.name,
      email: values.email,
      phone: values.phone,
      password: values.password,
    };

    registerMutation.mutate(payload, {
      onSuccess: () => {
        window.location.href = '/login';
      },
      onError: (err) => {
        console.error('REGISTER ERROR:', err);
      },
    });
  }
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      username: '',
      email: '',
      phone: '',
      password: '',
      passwordconfirmation: '',
    },
  });

  const [showPassword, setShowPassword] = useState(false);

  return (
    <section className='relative flex min-h-screen w-full flex-col items-center justify-center'>
      {/* Gradient tengah */}
      <div className='pointer-events-none absolute right-0 bottom-0 left-0 h-[20vh] bg-linear-to-b from-transparent via-[#522BC8]/25 to-[#522BC8]/60' />

      {/* Gradient kiri bawah */}
      <div className='pointer-events-none absolute bottom-0 left-0 h-[60vh] w-[60vw] bg-[radial-gradient(circle_at_bottom_left,#522BC8_0%,transparent_60%)] opacity-70'></div>

      {/* Gradient kanan bawah */}
      <div className='pointer-events-none absolute right-0 bottom-0 h-[60vh] w-[60vw] bg-[radial-gradient(circle_at_bottom_right,#522BC8_0%,transparent_60%)] opacity-70'></div>

      <div className='my-10 w-full max-w-md space-y-6 rounded-2xl border border-[#181D27] bg-black/20 px-6 py-10 backdrop-blur-2xl'>
        <div className='flex-center gap-[11px]'>
          <img className='h-9' src='icons/logo.png' alt='Logo-text' />
          <span className='display-xs-bold'>Sociality</span>
        </div>

        <div className='display-xs-bold text-center'> Register </div>

        {/* FORM*/}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-5'>
            {/* NAME FIELD */}
            <FormField
              control={form.control}
              name='name'
              render={({ field }) => (
                <FormItem>
                  <FormLabel className='text-sm-bold'>Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder='Enter your name'
                      type='name'
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* USERNAME FIELD */}
            <FormField
              control={form.control}
              name='username'
              render={({ field }) => (
                <FormItem>
                  <FormLabel className='text-sm-bold'>Username</FormLabel>
                  <FormControl>
                    <Input
                      placeholder='Enter your username'
                      type='username'
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* PHONE FIELD */}
            <FormField
              control={form.control}
              name='phone'
              render={({ field }) => (
                <FormItem>
                  <FormLabel className='text-sm-bold'>Number Phone</FormLabel>
                  <FormControl>
                    <Input
                      placeholder='Enter your number phone'
                      type='phone'
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* EMAIL FIELD */}
            <FormField
              control={form.control}
              name='email'
              render={({ field }) => (
                <FormItem>
                  <FormLabel className='text-sm-bold'>Email</FormLabel>
                  <FormControl>
                    <Input
                      placeholder='Enter your email'
                      type='email'
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* PASSWORD FIELD */}
            <FormField
              control={form.control}
              name='password'
              render={({ field }) => (
                <FormItem className=''>
                  <FormLabel className='text-sm-bold'>Password</FormLabel>
                  <FormControl>
                    <div className='relative'>
                      <Input
                        placeholder='Enter your password'
                        type='password'
                        {...field}
                        className='pr-10'
                      />

                      <button
                        type='button'
                        onClick={() => setShowPassword(!showPassword)}
                        className='absolute top-1/2 right-3 -translate-y-1/2 text-gray-500'
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* PASSWORD CONFIRMATION */}
            <FormField
              control={form.control}
              name='passwordconfirmation'
              render={({ field }) => (
                <FormItem className=''>
                  <FormLabel className='text-sm-bold'>
                    Confirm Password
                  </FormLabel>
                  <FormControl>
                    <div className='relative'>
                      <Input
                        placeholder='Enter your confirm password'
                        type='passwordconfirmation'
                        {...field}
                        className='pr-10'
                      />

                      <button
                        type='button'
                        onClick={() => setShowPassword(!showPassword)}
                        className='absolute top-1/2 right-3 -translate-y-1/2 text-gray-500'
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className='space-y-4'>
              <Button
                disabled={registerMutation.isPending}
                variant='default'
                type='submit'
                className='w-full'
              >
                <span className='text-md-bold'>
                  {' '}
                  {registerMutation.isPending ? 'Loading...' : 'Submit'}{' '}
                </span>
              </Button>
              <div className='flex items-center justify-center gap-1'>
                <span className='text-md-semibold'>
                  Don&apos;t have an account?{' '}
                </span>{' '}
                <Link href={'/login'}>
                  <Button variant='link' className='p-0'>
                    <span className='text-primary-500 text-md-bold'>Login</span>
                  </Button>
                </Link>
              </div>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}

export default Register;
