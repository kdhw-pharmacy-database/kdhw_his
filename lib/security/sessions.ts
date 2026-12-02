import { randomUUID } from 'crypto';
import prisma from '@/prisma/client';
import type { ClientInfo } from '@/lib/security/client-info';

const SESSION_DAYS = 30;

type AuditInput = {
  event: string;
  userId?: number | null;
  userName?: string | null;
  sessionId?: string | null;
  detail?: string | null;
  info?: ClientInfo | null;
};

export async function writeSecurityAudit(input: AuditInput) {
  await prisma.securityAuditLog.create({
    data: {
      event: input.event,
      userId: input.userId ?? null,
      userName: input.userName ?? null,
      sessionId: input.sessionId ?? null,
      detail: input.detail ?? null,
      ipAddress: input.info?.ipAddress ?? null,
      userAgent: input.info?.userAgent ?? null,
      browser: input.info?.browser ?? null,
      os: input.info?.os ?? null,
      device: input.info?.device ?? null,
      country: input.info?.country ?? null,
      region: input.info?.region ?? null,
      city: input.info?.city ?? null,
    },
  });
}

export async function openUserSession(input: {
  userId: number;
  userName: string | null;
  info: ClientInfo;
}) {
  const sessionId = randomUUID();
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await prisma.userSession.create({
    data: {
      userId: input.userId,
      userName: input.userName,
      sessionId,
      expiresAt,
      ipAddress: input.info.ipAddress,
      userAgent: input.info.userAgent,
      browser: input.info.browser,
      os: input.info.os,
      device: input.info.device,
      country: input.info.country,
      region: input.info.region,
      city: input.info.city,
    },
  });
  await writeSecurityAudit({
    event: 'login_success',
    userId: input.userId,
    userName: input.userName,
    sessionId,
    info: input.info,
  });
  return sessionId;
}

export async function recordLoginFailure(input: {
  userName: string;
  detail: string;
  info: ClientInfo;
}) {
  const user = await prisma.user.findFirst({
    where: { userName: input.userName.toLowerCase() },
    select: { userId: true, userName: true },
  });
  await writeSecurityAudit({
    event: 'login_failure',
    userId: user?.userId ?? null,
    userName: user?.userName ?? input.userName,
    detail: input.detail,
    info: input.info,
  });
}

export async function touchSession(sessionId: string) {
  const row = await prisma.userSession.findUnique({ where: { sessionId } });
  if (!row || row.revokedAt || row.expiresAt < new Date()) return false;
  if (Date.now() - row.lastSeenAt.getTime() > 5 * 60 * 1000) {
    await prisma.userSession.update({
      where: { sessionId },
      data: { lastSeenAt: new Date() },
    });
  }
  return true;
}

export async function closeUserSession(
  sessionId: string,
  reason: 'logout' | 'revoked',
  actorName?: string | null
) {
  const row = await prisma.userSession.findUnique({ where: { sessionId } });
  if (!row || row.revokedAt) return row;
  const updated = await prisma.userSession.update({
    where: { sessionId },
    data: { revokedAt: new Date(), revokeReason: reason },
  });
  await writeSecurityAudit({
    event: reason === 'logout' ? 'logout' : 'session_revoked',
    userId: row.userId,
    userName: row.userName,
    sessionId,
    detail: actorName ? `${reason} by ${actorName}` : reason,
  });
  return updated;
}
