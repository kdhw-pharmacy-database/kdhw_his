'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { revokeUserSession } from '@/app/(authenticated)/admin/security/actions';

export type SessionRow = {
  sessionId: string;
  userName: string | null;
  ipAddress: string | null;
  browser: string | null;
  os: string | null;
  device: string | null;
  location: string | null;
  createdAt: string;
  lastSeenAt: string;
  status: 'active' | 'revoked' | 'expired';
  current: boolean;
};

function deviceLabel(row: SessionRow) {
  return [row.browser, row.os, row.device].filter(Boolean).join(' · ') || '—';
}

export default function SessionTable({
  rows,
  showUser = false,
}: {
  rows: SessionRow[];
  showUser?: boolean;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function revoke(sessionId: string, current: boolean) {
    const message = current
      ? 'Revoke this device? You will be signed out.'
      : 'Revoke this session? That device will be signed out.';
    if (!window.confirm(message)) return;
    startTransition(async () => {
      const result = await revokeUserSession(sessionId);
      if (result?.error) {
        toast.error(result.error);
        return;
      }
      toast.success('Session revoked');
      router.refresh();
    });
  }

  if (rows.length === 0) {
    return <p className="text-sm text-muted-foreground">No sessions yet.</p>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          {showUser && <TableHead>User</TableHead>}
          <TableHead>Device</TableHead>
          <TableHead>IP</TableHead>
          <TableHead>Location</TableHead>
          <TableHead>Signed in</TableHead>
          <TableHead>Last seen</TableHead>
          <TableHead>Status</TableHead>
          <TableHead></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.sessionId}>
            {showUser && <TableCell>{row.userName || '—'}</TableCell>}
            <TableCell>
              {deviceLabel(row)}
              {row.current && (
                <Badge variant="secondary" className="ml-2">
                  This device
                </Badge>
              )}
            </TableCell>
            <TableCell>{row.ipAddress || '—'}</TableCell>
            <TableCell>{row.location || '—'}</TableCell>
            <TableCell>{row.createdAt}</TableCell>
            <TableCell>{row.lastSeenAt}</TableCell>
            <TableCell className="capitalize">{row.status}</TableCell>
            <TableCell>
              {row.status === 'active' && (
                <Button
                  variant="outline"
                  size="sm"
                  disabled={pending}
                  onClick={() => revoke(row.sessionId, row.current)}
                >
                  Revoke
                </Button>
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
