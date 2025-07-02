import { Header } from '@/components/header';
import { LoginForm } from '@/components/login-form';

export default function LoginPage() {
  return (
    <div className='min-h-screen bg-slate-50 dark:bg-slate-900'>
      <Header />
      <main className='flex items-center justify-center px-4 py-12'>
        <LoginForm />
      </main>
    </div>
  );
}
