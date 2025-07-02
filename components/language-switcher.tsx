'use client';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useLanguage } from '@/contexts/language-context';
import { Languages } from 'lucide-react';

export function LanguageSwitcher() {
  const { language, setLanguage, t, isLoaded } = useLanguage();

  if (!isLoaded) {
    return (
      <Button
        variant='ghost'
        size='sm'
        className='text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
        disabled
      >
        <Languages className='h-4 w-4 mr-2' />
        <span className='hidden sm:inline'>Language</span>
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant='ghost'
          size='sm'
          className='text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
        >
          <Languages className='h-4 w-4 mr-2' />
          <span className='hidden sm:inline'>{t('language')}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end'>
        <DropdownMenuItem
          onClick={() => setLanguage('en')}
          className={language === 'en' ? 'bg-slate-100 dark:bg-slate-700' : ''}
        >
          🇺🇸 English
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setLanguage('vi')}
          className={language === 'vi' ? 'bg-slate-100 dark:bg-slate-700' : ''}
        >
          🇻🇳 Tiếng Việt
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
