import { AITutorPage } from '@/components/ai-tutor-page';
import { Header } from '@/components/header';

export default function AITutorPageRoute() {
  return (
    <div className='min-h-screen bg-slate-50 dark:bg-slate-900'>
      <Header />
      <AITutorPage />
    </div>
  );
}
