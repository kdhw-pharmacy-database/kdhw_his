'use server';

import { revalidatePath } from 'next/cache';
import { authSession } from '@/lib/serverUtils';
import { signOut } from '@/auth';
import prisma from '@/prisma/client';
import { closeUserSession } from '@/lib/security/sessions';

export async function revokeUserSession(sessionId: string) {
  const session = await authSession();
  const role = session.user.role;

  const target = await prisma.userSession.findUnique({
    where: { sessionId },
  });
  if (!target || target.revokedAt) {
    return { error: 'Session not found' };
  }

  const ownsSession = String(target.userId) === String(session.user.id);
  if (!ownsSession && role !== 'admin' && role !== 'super-admin') {
    return { error: 'Not authorized' };
  }

  if (!ownsSession && role === 'admin') {
    const owner = await prisma.user.findUnique({
      where: { userId: target.userId },
      include: { role: true },
    });
    if (
      owner?.role?.name === 'super-admin' ||
      owner?.userName?.toLowerCase() === 'ehkhu'
    ) {
      return { error: 'Not authorized' };
    }
  }

  await closeUserSession(
    sessionId,
    'revoked',
    session.user.username || session.user.name
  );

  revalidatePath('/admin/security');
  revalidatePath('/account/sessions');
  revalidatePath(`/users/${target.userId}`);

  if (session.user.sessionId === sessionId) {
    await signOut({ redirectTo: '/login' });
  }

  return { ok: true };
}
