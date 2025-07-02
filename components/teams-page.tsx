'use client';

import { useLanguage } from '@/contexts/language-context';
import { Mail } from 'lucide-react';
import { TeamMemberCard } from './team-member-card';

export function TeamsPage() {
  const { t } = useLanguage();

  const teamMembers = [
    {
      name: 'Alex Johnson',
      role: t('ceoFounder'),
      bio: t('alexBio'),
      image:
        'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex&backgroundColor=b6e3f4,c0aede,d1d4f9',
      social: {
        github: 'https://github.com/alexjohnson',
        linkedin: 'https://linkedin.com/in/alexjohnson',
        twitter: 'https://twitter.com/alexjohnson',
        email: 'alex@roadmap-demo.vercel.app',
      },
    },
    {
      name: 'Sarah Chen',
      role: t('cto'),
      bio: t('sarahBio'),
      image:
        'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah&backgroundColor=ffdfbf,ffd5dc,c0aede',
      social: {
        github: 'https://github.com/sarahchen',
        linkedin: 'https://linkedin.com/in/sarahchen',
        email: 'sarah@roadmap-demo.vercel.app',
      },
    },
    {
      name: 'Marcus Rodriguez',
      role: t('leadFrontendDeveloper'),
      bio: t('marcusBio'),
      image:
        'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus&backgroundColor=d1d4f9,ffdfbf,b6e3f4',
      social: {
        github: 'https://github.com/marcusrodriguez',
        linkedin: 'https://linkedin.com/in/marcusrodriguez',
        twitter: 'https://twitter.com/marcusdev',
      },
    },
    {
      name: 'Emily Watson',
      role: t('productDesigner'),
      bio: t('emilyBio'),
      image:
        'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily&backgroundColor=ffd5dc,c0aede,ffdfbf',
      social: {
        linkedin: 'https://linkedin.com/in/emilywatson',
        twitter: 'https://twitter.com/emilydesigns',
        email: 'emily@roadmap-demo.vercel.app',
      },
    },
    {
      name: 'David Kim',
      role: t('backendDeveloper'),
      bio: t('davidBio'),
      image:
        'https://api.dicebear.com/7.x/avataaars/svg?seed=David&backgroundColor=b6e3f4,d1d4f9,ffd5dc',
      social: {
        github: 'https://github.com/davidkim',
        linkedin: 'https://linkedin.com/in/davidkim',
      },
    },
    {
      name: 'Lisa Thompson',
      role: t('contentStrategist'),
      bio: t('lisaBio'),
      image:
        'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa&backgroundColor=c0aede,ffdfbf,b6e3f4',
      social: {
        linkedin: 'https://linkedin.com/in/lisathompson',
        twitter: 'https://twitter.com/lisawrites',
        email: 'lisa@roadmap-demo.vercel.app',
      },
    },
  ];

  return (
    <div className='container mx-auto px-4 py-16'>
      {/* Hero Section */}
      <div className='text-center mb-16'>
        <h1 className='text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-6'>
          {t('meetOurTeam')}
        </h1>
        <p className='text-slate-600 dark:text-slate-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed'>
          {t('teamDescription')}
        </p>
      </div>

      {/* Team Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16'>
        {teamMembers.map((member, index) => (
          <TeamMemberCard key={index} member={member} />
        ))}
      </div>

      {/* Join Us Section */}
      <div className='bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg p-8 text-center'>
        <h2 className='text-2xl font-bold text-slate-900 dark:text-white mb-4'>
          {t('joinTeam')}
        </h2>
        <p className='text-slate-600 dark:text-slate-400 mb-6 max-w-2xl mx-auto'>
          {t('joinTeamDescription')}
        </p>
        <div className='flex flex-col sm:flex-row gap-4 justify-center'>
          <a
            href='mailto:careers@roadmap-demo.vercel.app'
            className='inline-flex items-center justify-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors'
          >
            <Mail className='h-4 w-4 mr-2' />
            careers@roadmap-demo.vercel.app
          </a>
          <a
            href='/careers'
            className='inline-flex items-center justify-center px-6 py-3 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-colors'
          >
            {t('viewOpenPositions')}
          </a>
        </div>
      </div>

      {/* Company Values */}
      <div className='mt-16'>
        <h2 className='text-3xl font-bold text-slate-900 dark:text-white text-center mb-12'>
          {t('ourValues')}
        </h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          <div className='text-center'>
            <div className='w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4'>
              <span className='text-2xl'>🎯</span>
            </div>
            <h3 className='text-xl font-semibold text-slate-900 dark:text-white mb-2'>
              {t('qualityFirst')}
            </h3>
            <p className='text-slate-600 dark:text-slate-400'>
              {t('qualityDescription')}
            </p>
          </div>
          <div className='text-center'>
            <div className='w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4'>
              <span className='text-2xl'>🤝</span>
            </div>
            <h3 className='text-xl font-semibold text-slate-900 dark:text-white mb-2'>
              {t('communityDriven')}
            </h3>
            <p className='text-slate-600 dark:text-slate-400'>
              {t('communityDescription')}
            </p>
          </div>
          <div className='text-center'>
            <div className='w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4'>
              <span className='text-2xl'>🚀</span>
            </div>
            <h3 className='text-xl font-semibold text-slate-900 dark:text-white mb-2'>
              {t('innovation')}
            </h3>
            <p className='text-slate-600 dark:text-slate-400'>
              {t('innovationDescription')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
