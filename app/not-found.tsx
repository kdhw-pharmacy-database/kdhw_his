export const dynamic = 'force-dynamic';
import { redirect } from 'next/navigation';
export default function NoFound() {
  redirect('/dashboard');
  return <div></div>;
}
