import prisma from '@/prisma/client';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { authSession } from '@/lib/serverUtils';
import UserDetailPage from '../_components/user-detail-page';
import type { SessionRow } from '@/app/(authenticated)/admin/security/session-table';

function isHiddenAccount(user: {
  userName?: string | null;
  role?: { name?: string | null } | null;
}) {
  return (
    user.userName?.toLowerCase() === 'ehkhu' ||
    user.role?.name === 'super-admin'
  );
}

function when(value: Date) {
  return value.toLocaleString('en-GB', { hour12: false });
}

export default async function UserPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await authSession();
  const userData = await prisma.user.findFirst({
    where: {
      userId: +id,
    },
    include: { role: { include: { permissions: true } }, organization: true },
  });
  if (!userData || isHiddenAccount(userData)) return redirect('/users');

  const sessions = await prisma.userSession.findMany({
    where: { userId: userData.userId },
    orderBy: { createdAt: 'desc' },
    take: 30,
  });
  const rows: SessionRow[] = sessions.map((row) => ({
    sessionId: row.sessionId,
    userName: row.userName,
    ipAddress: row.ipAddress,
    browser: row.browser,
    os: row.os,
    device: row.device,
    location: [row.city, row.region, row.country].filter(Boolean).join(', ') || null,
    createdAt: when(row.createdAt),
    lastSeenAt: when(row.lastSeenAt),
    status: row.revokedAt
      ? 'revoked'
      : row.expiresAt < new Date()
        ? 'expired'
        : 'active',
    current: row.sessionId === session.user.sessionId,
  }));

  return (
    <>
      <Suspense fallback={<p>Loading feed...</p>}>
        <UserDetailPage user={userData} sessions={rows} />
      </Suspense>
    </>
  );
}
