import { auth } from '@/auth';
import LoginPage from './(guest)/login/page';
import { redirect } from 'next/navigation';

export default async function Home() {
  const session = await auth();
  if (session?.user) {
    return redirect('/dashboard');
  }
  return <>{!session?.user && <LoginPage />}</>;
}
