'use client';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useLanguage } from '@/contexts/language-context';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Github, Mail, User } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

const signUpSchema = z
  .object({
    fullName: z.string().min(1, 'fullNameRequired').min(2, 'fullNameMinLength'),
    email: z.string().min(1, 'emailRequired').email('emailInvalid'),
    password: z.string().min(1, 'passwordRequired').min(8, 'passwordMinLength'),
    confirmPassword: z.string().min(1, 'confirmPasswordRequired'),
    agreeToTerms: z.boolean().refine(val => val === true, {
      message: 'termsRequired',
    }),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: 'passwordsDoNotMatch',
    path: ['confirmPassword'],
  });

type SignUpFormData = z.infer<typeof signUpSchema>;

export function SignUpForm() {
  const { t, isLoaded } = useLanguage();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
  });

  const agreeToTerms = watch('agreeToTerms');

  const onSubmit = async (data: SignUpFormData) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log('Sign up data:', data);
    setIsLoading(false);
    // Handle sign up logic here
  };

  const handleSocialSignUp = (provider: string) => {
    console.log(`Sign up with ${provider}`);
    // Handle social sign up logic here
  };

  if (!isLoaded) {
    return (
      <div className='w-full max-w-md space-y-8'>
        <div className='text-center'>
          <div className='h-8 w-48 bg-slate-200 dark:bg-slate-700 rounded mx-auto mb-2 animate-pulse'></div>
          <div className='h-4 w-64 bg-slate-200 dark:bg-slate-700 rounded mx-auto animate-pulse'></div>
        </div>
        <div className='bg-white dark:bg-slate-800 p-8 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700'>
          <div className='space-y-4'>
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className='h-10 bg-slate-200 dark:bg-slate-700 rounded animate-pulse'
              ></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className='w-full max-w-md space-y-8'>
      <div className='text-center'>
        <h1 className='text-3xl font-bold text-slate-900 dark:text-white'>
          {t('signUpTitle')}
        </h1>
        <p className='mt-2 text-slate-600 dark:text-slate-400'>
          {t('signUpSubtitle')}
        </p>
      </div>

      <div className='bg-white dark:bg-slate-800 p-8 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700'>
        {/* Social Sign Up Buttons */}
        <div className='space-y-3 mb-6'>
          <Button
            type='button'
            variant='outline'
            className='w-full bg-transparent border-slate-200 dark:border-slate-700'
            onClick={() => handleSocialSignUp('google')}
          >
            <Mail className='h-4 w-4 mr-2' />
            {t('signUpWithGoogle')}
          </Button>
          <Button
            type='button'
            variant='outline'
            className='w-full bg-transparent border-slate-200 dark:border-slate-700'
            onClick={() => handleSocialSignUp('github')}
          >
            <Github className='h-4 w-4 mr-2' />
            {t('signUpWithGitHub')}
          </Button>
        </div>

        <div className='relative'>
          <div className='absolute inset-0 flex items-center'>
            <Separator className='w-full' />
          </div>
          <div className='relative flex justify-center text-xs uppercase'>
            <span className='bg-white dark:bg-slate-800 px-2 text-slate-500 dark:text-slate-400'>
              {t('orContinueWith')}
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className='space-y-4 mt-6'>
          <div className='space-y-2'>
            <Label htmlFor='fullName'>{t('fullName')}</Label>
            <div className='relative'>
              <Input
                id='fullName'
                type='text'
                placeholder={t('fullNamePlaceholder')}
                {...register('fullName')}
                className={errors.fullName ? 'border-red-500 pl-10' : 'pl-10'}
              />
              <User className='absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400' />
            </div>
            {errors.fullName && (
              <p className='text-sm text-red-500'>
                {t(errors.fullName.message as any)}
              </p>
            )}
          </div>

          <div className='space-y-2'>
            <Label htmlFor='email'>{t('email')}</Label>
            <div className='relative'>
              <Input
                id='email'
                type='email'
                placeholder={t('emailPlaceholder')}
                {...register('email')}
                className={errors.email ? 'border-red-500 pl-10' : 'pl-10'}
              />
              <Mail className='absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400' />
            </div>
            {errors.email && (
              <p className='text-sm text-red-500'>
                {t(errors.email.message as any)}
              </p>
            )}
          </div>

          <div className='space-y-2'>
            <Label htmlFor='password'>{t('password')}</Label>
            <div className='relative'>
              <Input
                id='password'
                type={showPassword ? 'text' : 'password'}
                placeholder={t('passwordPlaceholder')}
                {...register('password')}
                className={errors.password ? 'border-red-500 pr-10' : 'pr-10'}
              />
              <button
                type='button'
                className='absolute inset-y-0 right-0 pr-3 flex items-center'
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className='h-4 w-4 text-slate-400' />
                ) : (
                  <Eye className='h-4 w-4 text-slate-400' />
                )}
              </button>
            </div>
            {errors.password && (
              <p className='text-sm text-red-500'>
                {t(errors.password.message as any)}
              </p>
            )}
          </div>

          <div className='space-y-2'>
            <Label htmlFor='confirmPassword'>{t('confirmPassword')}</Label>
            <div className='relative'>
              <Input
                id='confirmPassword'
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder={t('confirmPasswordPlaceholder')}
                {...register('confirmPassword')}
                className={
                  errors.confirmPassword ? 'border-red-500 pr-10' : 'pr-10'
                }
              />
              <button
                type='button'
                className='absolute inset-y-0 right-0 pr-3 flex items-center'
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? (
                  <EyeOff className='h-4 w-4 text-slate-400' />
                ) : (
                  <Eye className='h-4 w-4 text-slate-400' />
                )}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className='text-sm text-red-500'>
                {t(errors.confirmPassword.message as any)}
              </p>
            )}
          </div>

          <div className='flex items-start space-x-2'>
            <Checkbox
              id='agreeToTerms'
              checked={agreeToTerms}
              onCheckedChange={checked =>
                setValue('agreeToTerms', checked as boolean)
              }
              className='mt-1'
            />
            <Label htmlFor='agreeToTerms' className='text-sm leading-5'>
              {t('agreeToTerms').split('Terms of Service')[0]}
              <Link href='/terms' className='text-blue-600 hover:text-blue-500'>
                {t('termsOfService')}
              </Link>{' '}
              {t('and')}{' '}
              <Link
                href='/privacy'
                className='text-blue-600 hover:text-blue-500'
              >
                {t('privacyPolicy')}
              </Link>
            </Label>
          </div>
          {errors.agreeToTerms && (
            <p className='text-sm text-red-500'>
              {t(errors.agreeToTerms.message as any)}
            </p>
          )}

          <Button type='submit' className='w-full' disabled={isLoading}>
            {isLoading ? (
              <div className='flex items-center space-x-2'>
                <div className='w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin'></div>
                <span>{t('signUpButton')}</span>
              </div>
            ) : (
              t('signUpButton')
            )}
          </Button>
        </form>

        <div className='mt-6 text-center'>
          <p className='text-sm text-slate-600 dark:text-slate-400'>
            {t('alreadyHaveAccount')}{' '}
            <Link
              href='/login'
              className='text-blue-600 hover:text-blue-500 font-medium'
            >
              {t('signInHere')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
