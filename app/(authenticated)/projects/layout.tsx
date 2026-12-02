import { auth } from '@/auth';
import NotAuthorized from '@/components/not-authorized';
import { authSession } from '@/lib/serverUtils';

export default async function Layout({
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
  } else {
    return <NotAuthorized></NotAuthorized>;
  }
}
