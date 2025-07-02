'use client';

import { useLanguage } from '@/contexts/language-context';

export function HeroSection() {
  const { t, isLoaded } = useLanguage();

  if (!isLoaded) {
    return (
      <section className='py-20 px-4'>
        <div className='container mx-auto text-center'>
          <div className='h-16 w-96 mx-auto bg-gradient-to-r from-purple-200 to-pink-200 dark:from-purple-800 dark:to-pink-800 rounded-lg mb-6 animate-pulse'></div>
          <div className='h-6 w-full max-w-3xl mx-auto bg-slate-200 dark:bg-slate-700 rounded mb-4 animate-pulse'></div>
          <div className='h-6 w-2/3 max-w-2xl mx-auto bg-slate-200 dark:bg-slate-700 rounded animate-pulse'></div>
        </div>
      </section>
    );
  }

  return (
    <section className='py-20 px-4'>
      <div className='container mx-auto text-center'>
        <h1 className='text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-6'>
          {t('heroTitle')}
        </h1>
        <p className='text-slate-600 dark:text-slate-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed'>
          {t('heroDescription')}
        </p>
      </div>
    </section>
  );
}
