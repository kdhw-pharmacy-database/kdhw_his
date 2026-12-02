'use server';
import { auth, signOut } from '@/auth';
import prisma from '@/prisma/client';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export const storeCookie = async (key: string, value: string) => {
  const cookieStore = await cookies();
  const oneMonth = 30 * 24 * 60 * 60 * 1000; // Approximate 1 month in milliseconds
  cookieStore.set(key, value, { expires: Date.now() + oneMonth });
  //console.log(`set cookie ${key} , ${value}`);
};
export const getCookie = async (key: string) => {
  const cookieStore = await cookies();
  const data = cookieStore.get(key);
  //console.log(`get cookie ${key} , ${data}`);
  return data?.value;
};

// const session = await auth();
//   if (!session?.user) {
//     redirect('/login');
//   } else {
//     //console.log('user ', session);
//   }

export const authSession = async () => {
  const session = await auth();
  if (!session?.user) {
    redirect('/login');
  }

  const userId = Number(session.user.id);
  const dbUser = userId
    ? await prisma.user.findUnique({
        where: { userId },
        select: { userStatus: true },
      })
    : session.user.name
      ? await prisma.user.findFirst({
          where: { userFullName: session.user.name },
          select: { userStatus: true },
        })
      : null;

  if (dbUser && dbUser.userStatus !== 1) {
    await signOut({ redirectTo: '/login' });
  }

  return session;
};

export async function logUserAction(
  action: string,
  actionType: 'create' | 'update' | 'delete' | 'export'
) {
  const authUser = await authSession();
  if (authUser?.user.name === undefined || authUser?.user.name === null) {
    //console.log('No auth user found');
    return;
  }
  const user = await prisma.user.findUnique({
    where: { userName: authUser?.user.name },
  });
  //console.log('user found', user);
  await prisma.userActionRecord.create({
    data: {
      userId: user?.userId,
      userName: user?.userFullName ?? 'Known User',
      action,
      actionType,
    },
  });
}
