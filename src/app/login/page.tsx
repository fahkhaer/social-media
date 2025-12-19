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
import { useAppDispatch } from '@/src/redux/store';
import { useLogin } from '@/src/api/auth';
import { setUser } from '@/src/redux/slices/authSlice';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const formSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});
type FormValues = z.infer<typeof formSchema>;

function Login() {
  const loginMutation = useLogin();
  const router = useRouter();

  const onSubmit = (values: FormValues) => {
    console.log('📤 Payload:', values);

    loginMutation.mutate(values, {
      onSuccess: (data) => {
        console.log('Login success:', data);
        router.push('/');
      },
      onError: (err: any) => {
        console.error('LOGIN ERROR:', err.response?.data || err.message);
      },
    });
  };

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const [showPassword, setShowPassword] = useState(false);

  return (
    <section className='relative flex h-screen items-center'>
      {/* Gradient tengah */}
      <div className='pointer-events-none absolute right-0 bottom-0 left-0 h-[20vh] bg-linear-to-b from-transparent via-[#522BC8]/25 to-[#522BC8]/60' />

      {/* Gradient kiri bawah */}
      <div className='pointer-events-none absolute bottom-0 left-0 h-[60vh] w-[60vw] bg-[radial-gradient(circle_at_bottom_left,#522BC8_0%,transparent_60%)] opacity-70'></div>

      {/* Gradient kanan bawah */}
      <div className='pointer-events-none absolute right-0 bottom-0 h-[60vh] w-[60vw] bg-[radial-gradient(circle_at_bottom_right,#522BC8_0%,transparent_60%)] opacity-70'></div>

      <div className='mx-auto w-full max-w-md space-y-6 rounded-2xl border border-[#181D27] bg-black/20 px-6 py-10 backdrop-blur-2xl'>
        <div className='flex-center gap-[11px]'>
          <img className='h-9' src='/icons/logo.png' alt='Logo-text' />
          <span className='display-xs-bold'>Sociality</span>
        </div>

        <div className='display-xs-bold text-center'>Welcome Back! </div>

        {/* FORM*/}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-5'>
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
                        type={showPassword ? 'text' : 'password'}
                        {...field}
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
              <Button variant='default' type='submit' className='w-full'>
                <span className='text-md-bold'>Login </span>
              </Button>
              <div className='flex items-center justify-center gap-1'>
                <span className='text-md-semibold'>
                  Don&apos;t have an account?{' '}
                </span>{' '}
                <Button variant='link' className='p-0'>
                  <span className='text-primary-500 text-md-bold'>
                    <Link href={'/register'}>Register</Link>
                  </span>
                </Button>{' '}
              </div>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}

export default Login;
