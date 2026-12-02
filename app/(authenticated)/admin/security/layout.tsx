import NotAuthorized from '@/components/not-authorized';
import { authSession } from '@/lib/serverUtils';
import type { ReactNode } from 'react';

export default async function SecurityLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const authUser = await authSession();
  if (authUser.user.role !== 'super-admin') {
    return <NotAuthorized />;
  }
  return <>{children}</>;
}
