import { Header } from '@/components/header';
import { SignUpForm } from '@/components/signup-form';

export default function SignUpPage() {
  return (
    <div className='min-h-screen bg-slate-50 dark:bg-slate-900'>
      <Header />
      <main className='flex items-center justify-center px-4 py-12'>
        <SignUpForm />
      </main>
    </div>
  );
}
