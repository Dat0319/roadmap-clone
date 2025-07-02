'use client';

import { LanguageSwitcher } from '@/components/language-switcher';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/language-context';
import { Bot, ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from 'next-themes';
import Link from 'next/link';
import { useState } from 'react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const { t, isLoaded } = useLanguage();

  // Show loading state while language is loading
  // <div className="h-8 w-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
  // <Map className="h-5 w-5 text-white" />
  if (!isLoaded) {
    return (
      <header className='border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-slate-900/60'>
        <div className='container mx-auto px-4'>
          <div className='flex h-16 items-center justify-between'>
            <div className='flex items-center space-x-8'>
              <Link href='/' className='flex items-center space-x-2'>
                <img
                  src='/logo.png'
                  alt='Roadmap Logo'
                  className='h-8 w-auto'
                />
              </Link>
              <nav className='hidden md:flex items-center space-x-6'>
                <div className='h-4 w-16 bg-slate-200 dark:bg-slate-700 rounded animate-pulse'></div>
                <div className='h-4 w-20 bg-slate-200 dark:bg-slate-700 rounded animate-pulse'></div>
                <div className='h-4 w-16 bg-slate-200 dark:bg-slate-700 rounded animate-pulse'></div>
                <div className='h-4 w-12 bg-slate-200 dark:bg-slate-700 rounded animate-pulse'></div>
              </nav>
            </div>
            <div className='hidden md:flex items-center space-x-4'>
              <LanguageSwitcher />
              <Button
                variant='ghost'
                size='sm'
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className='text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              >
                <Sun className='h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0' />
                <Moon className='absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100' />
              </Button>
              <div className='h-8 w-12 bg-slate-200 dark:bg-slate-700 rounded animate-pulse'></div>
              <div className='h-8 w-16 bg-slate-200 dark:bg-slate-700 rounded animate-pulse'></div>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className='border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-slate-900/60'>
      <div className='container mx-auto px-4'>
        <div className='flex h-16 items-center justify-between'>
          <div className='flex items-center space-x-8'>
            <Link href='/' className='flex items-center space-x-2'>
              <img src='/logo.png' alt='Roadmap Logo' className='h-8 w-auto' />
            </Link>

            <nav className='hidden md:flex items-center space-x-6'>
              <Link
                href='/'
                className='text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors'
              >
                {t('startHere')}
              </Link>
              <div className='relative group'>
                <button className='flex items-center space-x-1 text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors'>
                  <span>{t('roadmaps')}</span>
                  <ChevronDown className='h-4 w-4' />
                </button>
              </div>
              <Link
                href='/ai-tutor'
                className='flex items-center space-x-1 text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors'
              >
                <Bot className='h-4 w-4' />
                <span>{t('aiTutor')}</span>
              </Link>
              <Link
                href='/teams'
                className='text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors'
              >
                {t('teams')}
              </Link>
            </nav>
          </div>

          <div className='hidden md:flex items-center space-x-4'>
            <LanguageSwitcher />
            <Button
              variant='ghost'
              size='sm'
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className='text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            >
              <Sun className='h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0' />
              <Moon className='absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100' />
            </Button>
            <Link href='/login'>
              <Button
                variant='ghost'
                className='text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              >
                {t('login')}
              </Button>
            </Link>
            <Link href='/signup'>
              <Button className='bg-blue-600 hover:bg-blue-700'>
                {t('signUp')}
              </Button>
            </Link>
          </div>

          <button
            className='md:hidden text-slate-700 dark:text-slate-300'
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className='h-6 w-6' />
            ) : (
              <Menu className='h-6 w-6' />
            )}
          </button>
        </div>

        {isMenuOpen && (
          <div className='md:hidden py-4 border-t border-slate-200 dark:border-slate-800'>
            <nav className='flex flex-col space-y-4'>
              <Link
                href='/'
                className='text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors'
                onClick={() => setIsMenuOpen(false)}
              >
                {t('startHere')}
              </Link>
              <Link
                href='/roadmaps'
                className='text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors'
                onClick={() => setIsMenuOpen(false)}
              >
                {t('roadmaps')}
              </Link>
              <Link
                href='/ai-tutor'
                className='flex items-center space-x-1 text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors'
                onClick={() => setIsMenuOpen(false)}
              >
                <Bot className='h-4 w-4' />
                <span>{t('aiTutor')}</span>
              </Link>
              <Link
                href='/teams'
                className='text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors'
                onClick={() => setIsMenuOpen(false)}
              >
                {t('teams')}
              </Link>
              <div className='flex flex-col space-y-2 pt-4'>
                <div className='px-2'>
                  <LanguageSwitcher />
                </div>
                <Button
                  variant='ghost'
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className='text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white justify-start'
                >
                  <Sun className='h-4 w-4 mr-2 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0' />
                  <Moon className='absolute h-4 w-4 ml-2 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100' />
                  <span className='ml-6'>{t('toggleTheme')}</span>
                </Button>
                <Link href='/login' onClick={() => setIsMenuOpen(false)}>
                  <Button
                    variant='ghost'
                    className='text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white justify-start w-full'
                  >
                    {t('login')}
                  </Button>
                </Link>
                <Link href='/signup' onClick={() => setIsMenuOpen(false)}>
                  <Button className='bg-blue-600 hover:bg-blue-700 justify-start w-full'>
                    {t('signUp')}
                  </Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
