import NotAuthorized from '@/components/not-authorized';
import { authSession } from '@/lib/serverUtils';

export default async function ExportLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const authUser = await authSession();
  if (!authUser) {
    return null;
  }
  if (
    authUser?.user.role === 'admin' ||
    authUser?.user.role === 'super-admin'
  ) {
    return <>{children}</>;
  }
  return <NotAuthorized />;
}
