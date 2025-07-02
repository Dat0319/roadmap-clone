'use client';

import { useLanguage } from '@/contexts/language-context';
import Link from 'next/link';

interface RoadmapCardProps {
  title: string;
  icon: string;
  isNew?: boolean;
  isSoon?: boolean;
}

export function RoadmapCard({
  title,
  icon,
  isNew = false,
  isSoon = false,
}: RoadmapCardProps) {
  const { t } = useLanguage();
  const slug = title.toLowerCase().replace(/\s+/g, '-');

  return (
    <Link href={`/roadmap/${slug}`}>
      <div className='group relative bg-white hover:bg-slate-50 dark:bg-slate-800/50 dark:hover:bg-slate-800 border border-slate-200 hover:border-slate-300 dark:border-slate-700 dark:hover:border-slate-600 rounded-lg p-4 transition-all duration-200 cursor-pointer shadow-sm'>
        {isNew && (
          <div className='absolute -top-2 -right-2 bg-purple-500 text-white text-xs px-2 py-1 rounded-full'>
            {t('new')}
          </div>
        )}
        {isSoon && (
          <div className='absolute -top-2 -right-2 bg-yellow-600 text-white text-xs px-2 py-1 rounded-full'>
            {t('soon')}
          </div>
        )}
        <div className='flex items-center space-x-3'>
          <span className='text-2xl'>{icon}</span>
          <span className='text-slate-700 group-hover:text-slate-900 dark:text-slate-200 dark:group-hover:text-white font-medium'>
            {title}
          </span>
        </div>
      </div>
    </Link>
  );
}
