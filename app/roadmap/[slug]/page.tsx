import { AITutorButton } from '@/components/ai-tutor-button';
import { Header } from '@/components/header';
import { RoadmapDetail } from '@/components/roadmap-detail';

interface RoadmapPageProps {
  params: Promise<{ slug: string }>;
}

export default async function RoadmapPage({ params }: RoadmapPageProps) {
  const { slug } = await params;

  return (
    <div className='min-h-screen bg-slate-50 dark:bg-slate-900'>
      <Header />
      <main>
        <RoadmapDetail slug={slug} />
        <AITutorButton />
      </main>
    </div>
  );
}
