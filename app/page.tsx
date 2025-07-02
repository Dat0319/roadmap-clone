import { AITutorButton } from '@/components/ai-tutor-button';
import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { RoadmapGrid } from '@/components/roadmap-grid';

export default function HomePage() {
  return (
    <div className='min-h-screen bg-slate-50 dark:bg-slate-900'>
      <Header />
      <main>
        <HeroSection />
        <RoadmapGrid />
        <AITutorButton />
      </main>
    </div>
  );
}
