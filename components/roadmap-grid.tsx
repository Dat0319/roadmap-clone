'use client';

import { useLanguage } from '@/contexts/language-context';
import { Plus } from 'lucide-react';
import { RoadmapCard } from './roadmap-card';

const roleBasedRoadmaps = [
  { title: 'Frontend', icon: '●', isNew: false },
  { title: 'Backend', icon: '■', isNew: false },
  { title: 'DevOps', icon: '▲', isNew: false },
  { title: 'Full Stack', icon: '◆', isNew: false },
  { title: 'AI Engineer', icon: '◉', isNew: true },
  { title: 'Data Analyst', icon: '▣', isNew: false },
  { title: 'Android', icon: '▼', isNew: false },
  { title: 'iOS', icon: '◀', isNew: false },
  { title: 'AI and Data Scientist', icon: '◎', isNew: false },
  { title: 'Blockchain', icon: '⬢', isNew: false },
  { title: 'QA', icon: '✓', isNew: false },
  { title: 'PostgreSQL', icon: '▬', isNew: false },
  { title: 'Cyber Security', icon: '⬟', isNew: false },
  { title: 'UX Design', icon: '○', isNew: false },
  { title: 'Software Architect', icon: '△', isNew: false, isSoon: true },
  { title: 'Technical Writer', icon: '✎', isNew: false, isSoon: true },
  { title: 'MLOps', icon: '⟲', isNew: false, isSoon: true },
  { title: 'Game Developer', icon: '▶', isNew: false, isSoon: true },
  { title: 'Product Manager', icon: '☰', isNew: false, isSoon: true },
  { title: 'Engineering Manager', icon: '⚬', isNew: false, isSoon: true },
  { title: 'Developer Relations', icon: '⟷', isNew: false, isSoon: true },
];

const skillBasedRoadmaps = [
  { title: 'SQL', icon: '▤', isNew: false },
  { title: 'Computer Science', icon: '□', isNew: false },
  { title: 'React', icon: '⟐', isNew: false },
  { title: 'JavaScript', icon: '◐', isNew: false },
  { title: 'Python', icon: '◑', isNew: false },
  { title: 'Java', icon: '◒', isNew: false },
  { title: 'Spring Boot', icon: '◓', isNew: false },
  { title: 'Go', icon: '◔', isNew: false },
  { title: 'Docker', icon: '⬛', isNew: false },
  { title: 'Kubernetes', icon: '⬜', isNew: false },
  { title: 'MongoDB', icon: '◈', isNew: false },
  { title: 'System Design', icon: '⬣', isNew: false },
];

// var a = roleBasedRoadmaps.map(x => x.title.toLowerCase().replace(/\s+/g, '-'));
// var b = skillBasedRoadmaps.map(x => x.title.toLowerCase().replace(/\s+/g, '-'));

// console.log(a, b);

// [
//   'frontend',
//   'backend',
//   'devops',
//   'full-stack',
//   'ai-engineer',
//   'data-analyst',
//   'android',
//   'ios',
//   'ai-and-data-scientist',
//   'blockchain',
//   'qa',
//   'postgresql',
//   'cyber-security',
//   'ux-design',
//   'software-architect',
//   'technical-writer',
//   'mlops',
//   'game-developer',
//   'product-manager',
//   'engineering-manager',
//   'developer-relations',
// ]
// [
//   'sql',
//   'computer-science',
//   'react',
//   'javascript',
//   'python',
//   'java',
//   'spring-boot',
//   'go',
//   'docker',
//   'kubernetes',
//   'mongodb',
//   'system-design'
// ];

export function RoadmapGrid() {
  const { t, isLoaded } = useLanguage();

  if (!isLoaded) {
    return (
      <div className='container mx-auto px-4 pb-20'>
        <section className='mb-16'>
          <div className='h-8 w-64 mx-auto bg-slate-200 dark:bg-slate-700 rounded mb-8 animate-pulse'></div>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8'>
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className='h-16 bg-slate-200 dark:bg-slate-700 rounded-lg animate-pulse'
              ></div>
            ))}
          </div>
          <div className='flex justify-center'>
            <div className='h-10 w-48 bg-slate-200 dark:bg-slate-700 rounded-lg animate-pulse'></div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className='container mx-auto px-4 pb-20'>
      <section className='mb-16'>
        <h2 className='text-2xl font-semibold text-slate-700 dark:text-slate-300 mb-8 text-center'>
          {t('roleBasedRoadmaps')}
        </h2>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8'>
          {roleBasedRoadmaps.map(roadmap => (
            <RoadmapCard
              key={roadmap.title}
              title={roadmap.title}
              icon={roadmap.icon}
              isNew={roadmap.isNew}
              isSoon={roadmap?.isSoon || false}
            />
          ))}
        </div>
        <div className='flex justify-center'>
          <button className='flex items-center space-x-2 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors border border-slate-300 hover:border-slate-400 dark:border-slate-700 dark:hover:border-slate-600 rounded-lg px-4 py-2'>
            <Plus className='h-4 w-4' />
            <span>{t('createRoadmap')}</span>
          </button>
        </div>
      </section>

      <section>
        <h2 className='text-2xl font-semibold text-slate-700 dark:text-slate-300 mb-8 text-center'>
          {t('skillBasedRoadmaps')}
        </h2>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
          {skillBasedRoadmaps.map(roadmap => (
            <RoadmapCard
              key={roadmap.title}
              title={roadmap.title}
              icon={roadmap.icon}
              isNew={roadmap.isNew}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
