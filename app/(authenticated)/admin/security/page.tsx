import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import prisma from '@/prisma/client';
import { geoDatabaseReady } from '@/lib/security/client-info';
import { authSession } from '@/lib/serverUtils';
import SessionTable, { type SessionRow } from './session-table';

function when(value: Date) {
  return value.toLocaleString('en-GB', { hour12: false });
}

function locationOf(row: {
  city: string | null;
  region: string | null;
  country: string | null;
}) {
  return [row.city, row.region, row.country].filter(Boolean).join(', ');
}

function sessionStatus(row: { revokedAt: Date | null; expiresAt: Date }) {
  if (row.revokedAt) return 'revoked' as const;
  if (row.expiresAt < new Date()) return 'expired' as const;
  return 'active' as const;
}

export default async function SecurityPage() {
  const session = await authSession();
  const now = new Date();
  const [active, recent, history] = await Promise.all([
    prisma.userSession.findMany({
      where: { revokedAt: null, expiresAt: { gt: now } },
      orderBy: { lastSeenAt: 'desc' },
      take: 200,
    }),
    prisma.userSession.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
    }),
    prisma.securityAuditLog.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100,
    }),
  ]);

  const currentId = session.user.sessionId;
  const toRow = (row: (typeof recent)[number]): SessionRow => ({
    sessionId: row.sessionId,
    userName: row.userName,
    ipAddress: row.ipAddress,
    browser: row.browser,
    os: row.os,
    device: row.device,
    location: locationOf(row) || null,
    createdAt: when(row.createdAt),
    lastSeenAt: when(row.lastSeenAt),
    status: sessionStatus(row),
    current: row.sessionId === currentId,
  });

  const ips = new Set(active.map((row) => row.ipAddress).filter(Boolean));
  const devices = new Set(
    active.map((row) => [row.browser, row.os, row.device].filter(Boolean).join(' | ')).filter(Boolean)
  );
  const places = new Set(active.map((row) => locationOf(row)).filter(Boolean));

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold">Login sessions</h1>
        {!geoDatabaseReady() && (
          <p className="text-sm text-muted-foreground">
            Location stays blank until a GeoLite2 City database is available at
            data/GeoLite2-City.mmdb or GEOIP_DB_PATH.
          </p>
        )}
      </div>
      <div className="grid gap-3 sm:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Active sessions</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">{active.length}</CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Devices</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">{devices.size}</CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">IP addresses</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">{ips.size}</CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Locations</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">{places.size}</CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Active sessions</CardTitle>
        </CardHeader>
        <CardContent>
          <SessionTable rows={active.map(toRow)} showUser />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent sessions</CardTitle>
        </CardHeader>
        <CardContent>
          <SessionTable rows={recent.map(toRow)} showUser />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Login history</CardTitle>
        </CardHeader>
        <CardContent>
          {history.length === 0 ? (
            <p className="text-sm text-muted-foreground">No login events yet.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>When</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Event</TableHead>
                  <TableHead>Device</TableHead>
                  <TableHead>IP</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Detail</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {history.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell>{when(row.createdAt)}</TableCell>
                    <TableCell>{row.userName || '—'}</TableCell>
                    <TableCell>{row.event.replaceAll('_', ' ')}</TableCell>
                    <TableCell>
                      {[row.browser, row.os, row.device].filter(Boolean).join(' · ') || '—'}
                    </TableCell>
                    <TableCell>{row.ipAddress || '—'}</TableCell>
                    <TableCell>{locationOf(row) || '—'}</TableCell>
                    <TableCell>{row.detail || '—'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
