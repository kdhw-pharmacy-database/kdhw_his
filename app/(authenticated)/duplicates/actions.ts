'use server';

import { revalidatePath } from 'next/cache';
import prisma from '@/prisma/client';
import { authSession } from '@/lib/serverUtils';
import {
  cleanDuplicates,
  listDuplicateDetails,
  scanDuplicates,
  softDeleteDuplicateRow,
  type DuplicateRange,
  type DuplicateServiceKey,
} from '@/lib/duplicates';

type ActionKind = 'create' | 'update' | 'delete' | 'export';

async function requireRole() {
  const session = await authSession();
  const role = session.user.role;
  if (role !== 'admin' && role !== 'super-admin') {
    return null;
  }
  return session;
}

async function saveUserAction(
  session: { user: { id?: string; name?: string | null; username?: string } },
  action: string,
  actionType: ActionKind
) {
  const userId = Number(session.user.id);
  let actor = userId
    ? await prisma.user.findUnique({ where: { userId } })
    : null;
  if (!actor && session.user.username) {
    actor = await prisma.user.findFirst({
      where: { userName: session.user.username },
    });
  }
  if (!actor && session.user.name) {
    actor = await prisma.user.findFirst({
      where: { userFullName: session.user.name },
    });
  }
  if (!actor) {
    throw new Error('Could not save the user action');
  }

  await prisma.userActionRecord.create({
    data: {
      userId: actor.userId,
      userName: actor.userFullName ?? actor.userName ?? 'Known User',
      action,
      actionType,
    },
  });
}

function rangeText(range: DuplicateRange) {
  const from = range.from || 'any';
  const to = range.to || 'any';
  const project = range.projectId || 'all';
  return `from ${from} to ${to}, project ${project}`;
}

const serviceKeys: DuplicateServiceKey[] = [
  'gm',
  'medopd',
  'surgopd',
  'anc',
  'pnc',
  'delivery',
  'fp',
  'rh',
  'ipd',
];

export async function scanDuplicateRecords(range: DuplicateRange) {
  const session = await requireRole();
  if (!session) {
    return { data: null, error: 'Not authorized' };
  }

  try {
    const data = await scanDuplicates(range);
    const extra = data.rows.reduce((sum, row) => sum + row.extraRows, 0);
    await saveUserAction(
      session,
      `Duplicate scan ${rangeText(range)}, extra rows ${extra}`,
      'export'
    );
    return { data, error: null };
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Scan failed',
    };
  }
}

export async function viewDuplicateRecords(input: {
  key: DuplicateServiceKey;
  from?: string | null;
  to?: string | null;
  projectId?: string | null;
}) {
  const session = await requireRole();
  if (!session) {
    return { data: null, error: 'Not authorized' };
  }

  try {
    const data = await listDuplicateDetails(input.key, {
      from: input.from,
      to: input.to,
      projectId: input.projectId,
    });
    await saveUserAction(
      session,
      `Duplicate view ${input.key} ${rangeText(input)}, rows ${data.rows.length}`,
      'export'
    );
    return { data, error: null };
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Could not load details',
    };
  }
}

export async function softDeleteOneDuplicate(input: {
  key: DuplicateServiceKey;
  id: number;
  from?: string | null;
  to?: string | null;
  projectId?: string | null;
}) {
  const session = await requireRole();
  if (!session) {
    return { data: null, error: 'Not authorized' };
  }

  try {
    const data = await softDeleteDuplicateRow(input.key, input.id, {
      from: input.from,
      to: input.to,
      projectId: input.projectId,
    });
    await saveUserAction(
      session,
      `Soft delete duplicate ${input.key} id ${input.id} ${rangeText(input)}`,
      'delete'
    );
    revalidatePath('/duplicates');
    return { data, error: null };
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Soft delete failed',
    };
  }
}

export async function cleanDuplicateRecords(input: {
  key: DuplicateServiceKey | 'all';
  from?: string | null;
  to?: string | null;
  projectId?: string | null;
  mode?: 'soft' | 'hard';
}) {
  const session = await requireRole();
  if (!session) {
    return { data: null, error: 'Not authorized' };
  }

  const mode = input.mode === 'hard' ? 'hard' : 'soft';
  if (mode === 'hard' && session.user.role !== 'super-admin') {
    return { data: null, error: 'Only super-admin can hard delete' };
  }

  try {
    const keys = input.key === 'all' ? serviceKeys : [input.key];
    const cleaned = [];
    for (const key of keys) {
      cleaned.push(
        await cleanDuplicates(
          key,
          {
            from: input.from,
            to: input.to,
            projectId: input.projectId,
          },
          mode
        )
      );
    }

    const removedRows = cleaned.reduce((sum, item) => sum + item.removedRows, 0);
    const removedLabs = cleaned.reduce((sum, item) => sum + item.removedLabs, 0);
    const verb = mode === 'hard' ? 'Hard delete' : 'Soft delete';
    await saveUserAction(
      session,
      `${verb} duplicates ${input.key} ${rangeText(input)}, rows ${removedRows}, labs ${removedLabs}`,
      'delete'
    );

    revalidatePath('/duplicates');
    return { data: cleaned, error: null };
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Clean failed',
    };
  }
}
