import { NextResponse } from 'next/server';
import prisma from '@/prisma/client';
import { authSession } from '@/lib/serverUtils';
import { runVisitTimingBatch } from '@/lib/anc-visit-timing';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

async function requireAdmin() {
  const session = await authSession();
  if (session.user.role !== 'admin' && session.user.role !== 'super-admin') {
    return null;
  }
  return session;
}

export async function POST(request: Request) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: 'Not authorized' }, { status: 403 });
  }

  try {
    const body = await request.json();
    const result = await runVisitTimingBatch({
      projectId: String(body.projectId ?? ''),
      from: String(body.from ?? ''),
      to: String(body.to ?? ''),
      cursor: body.cursor ? String(body.cursor) : '',
    });

    if (result.done) {
      const userId = Number(session.user.id);
      const actor = userId
        ? await prisma.user.findUnique({ where: { userId } })
        : null;
      if (actor) {
        await prisma.userActionRecord.create({
          data: {
            userId: actor.userId,
            userName: actor.userFullName ?? actor.userName ?? 'Known User',
            action: `ANC visit timing project ${body.projectId || 'all'} from ${body.from} to ${body.to}, women ${result.totalWomen}`,
            actionType: 'update',
          },
        });
      }
    }

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Calculation failed' },
      { status: 500 }
    );
  }
}
