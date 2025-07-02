import { AITutorButton } from '@/components/ai-tutor-button';
import { Header } from '@/components/header';
import { TeamsPage } from '@/components/teams-page';

export default function Teams() {
  return (
    <div className='min-h-screen bg-slate-50 dark:bg-slate-900'>
      <Header />
      <main>
        <TeamsPage />
        <AITutorButton />
      </main>
    </div>
  );
}
