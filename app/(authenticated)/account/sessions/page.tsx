import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import prisma from '@/prisma/client';
import { authSession } from '@/lib/serverUtils';
import SessionTable, { type SessionRow } from '../../admin/security/session-table';

function when(value: Date) {
  return value.toLocaleString('en-GB', { hour12: false });
}

export default async function MySessionsPage() {
  const session = await authSession();
  const userId = Number(session.user.id);
  const sessions = userId
    ? await prisma.userSession.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        take: 30,
      })
    : [];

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
    <Card>
      <CardHeader>
        <CardTitle>My sessions</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-3 text-sm text-muted-foreground">
          Sessions signed in before this update stay valid until they expire.
          New sign-ins appear here and can be revoked.
        </p>
        <SessionTable rows={rows} />
      </CardContent>
    </Card>
  );
}
