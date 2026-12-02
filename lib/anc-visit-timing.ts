import prisma from '@/prisma/client';
import { Prisma } from '@prisma/client';

const SKILLED_POSITIONS = new Set([1, 2, 6, 7, 11, 12]);
const WOMEN_PER_BATCH = 80;
const ROWS_PER_UPDATE = 200;

export type VisitTimingInput = {
  projectId: string;
  from: string;
  to: string;
  cursor?: string | null;
};

export type VisitTimingBatch = {
  totalWomen: number;
  batchWomen: number;
  batchRows: number;
  nextCursor: string | null;
  done: boolean;
};

type VisitRow = {
  id: number;
  regId: string;
  providedDate: Date | string | null;
  gravida: number | null;
  gp: number | null;
  position: number | null;
};

type CountedVisit = VisitRow & {
  visit: number;
  visitSkill: number;
  vtCount: number;
  visitTiming: number;
  visitTimingSkill: number;
};

function asNumber(value: unknown) {
  if (value == null || value === '') return null;
  const parsed = typeof value === 'bigint' ? Number(value) : Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function gestationalBucket(gp: number | null) {
  if (gp == null) return null;
  if (gp < 1) return 0;
  if (gp < 15) return 1;
  if (gp < 29) return 2;
  if (gp < 35) return 3;
  return 4;
}

function groupName(regId: string, gravida: number | null) {
  return `${regId}\0${gravida ?? ''}`;
}

function strictOrder(items: { id: number; vt: number }[]) {
  const timing = new Map<number, number>();
  let currentMax = 0;
  const allowed = new Set<number>();
  for (const item of items) {
    const vt = item.vt;
    if (vt === currentMax + 1) {
      currentMax += 1;
      allowed.add(vt);
      timing.set(item.id, vt);
    } else if (vt > currentMax) {
      timing.set(item.id, 0);
    } else if (allowed.has(vt) && vt === currentMax) {
      timing.set(item.id, vt);
    } else {
      timing.set(item.id, 0);
    }
  }
  return timing;
}

function countVisits(rows: VisitRow[]) {
  const groups = new Map<string, VisitRow[]>();
  for (const row of rows) {
    const key = groupName(row.regId, row.gravida);
    const list = groups.get(key) ?? [];
    list.push(row);
    groups.set(key, list);
  }

  const counted: CountedVisit[] = [];
  for (const list of groups.values()) {
    list.sort((a, b) => {
      const dateA = a.providedDate ? new Date(a.providedDate).getTime() : 0;
      const dateB = b.providedDate ? new Date(b.providedDate).getTime() : 0;
      if (dateA !== dateB) return dateA - dateB;
      return a.id - b.id;
    });
    let previousMax: number | null = null;
    list.forEach((row, index) => {
      const visit = index + 1;
      const bucket = gestationalBucket(row.gp);
      const vtCount =
        bucket ?? (previousMax == null ? visit : previousMax);
      if (bucket != null) {
        previousMax = previousMax == null ? bucket : Math.max(previousMax, bucket);
      }
      counted.push({
        ...row,
        visit,
        visitSkill: SKILLED_POSITIONS.has(Number(row.position)) ? visit : 0,
        vtCount,
        visitTiming: 0,
        visitTimingSkill: 0,
      });
    });
  }

  for (const list of groups.keys()) {
    const items = counted.filter((row) => groupName(row.regId, row.gravida) === list);
    const timing = strictOrder(items.map((row) => ({ id: row.id, vt: row.vtCount })));
    const skillTiming = strictOrder(
      items.map((row) => ({
        id: row.id,
        vt: SKILLED_POSITIONS.has(Number(row.position)) ? row.vtCount : 0,
      }))
    );
    for (const row of items) {
      row.visitTiming = timing.get(row.id) ?? 0;
      row.visitTimingSkill = skillTiming.get(row.id) ?? 0;
    }
  }

  return counted;
}

function dateSql(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new Error('Choose a valid date');
  }
  return value;
}

export async function runVisitTimingBatch(
  input: VisitTimingInput
): Promise<VisitTimingBatch> {
  const from = dateSql(input.from);
  const to = dateSql(input.to);
  if (from > to) throw new Error('The start date is after the end date');
  const projectId = input.projectId?.trim() ?? '';
  const cursor = input.cursor?.trim() ?? '';

  const projectFilter = projectId
    ? Prisma.sql`AND ANPROJECT = ${projectId}`
    : Prisma.empty;
  const cursorFilter = cursor
    ? Prisma.sql`AND ANREGID > ${cursor}`
    : Prisma.empty;

  const totalRows = await prisma.$queryRaw<{ total: number | bigint }[]>`
    SELECT COUNT(DISTINCT ANREGID) AS total
    FROM TBL_ANC
    WHERE ANSTATUS < 3
      AND ANPROVIDEDDATE >= ${from}
      AND ANPROVIDEDDATE <= ${to}
      ${projectFilter}
  `;
  const totalWomen = Number(totalRows[0]?.total ?? 0);
  if (totalWomen === 0) {
    return {
      totalWomen: 0,
      batchWomen: 0,
      batchRows: 0,
      nextCursor: null,
      done: true,
    };
  }

  const women = await prisma.$queryRaw<{ regId: string }[]>`
    SELECT DISTINCT ANREGID AS regId
    FROM TBL_ANC
    WHERE ANSTATUS < 3
      AND ANPROVIDEDDATE >= ${from}
      AND ANPROVIDEDDATE <= ${to}
      ${projectFilter}
      ${cursorFilter}
    ORDER BY ANREGID
    LIMIT ${WOMEN_PER_BATCH}
  `;

  if (women.length === 0) {
    return {
      totalWomen,
      batchWomen: 0,
      batchRows: 0,
      nextCursor: null,
      done: true,
    };
  }

  const regIds = women.map((row) => String(row.regId));
  const visits = await prisma.$queryRaw<Record<string, unknown>[]>`
    SELECT
      ID AS id,
      ANREGID AS regId,
      ANPROVIDEDDATE AS providedDate,
      ANG AS gravida,
      ANGP AS gp,
      ANPROVIDERPOSITION AS position
    FROM TBL_ANC
    WHERE ANSTATUS < 3
      AND ANREGID IN (${Prisma.join(regIds)})
    ORDER BY ANREGID, ANPROVIDEDDATE, ID
  `;

  const counted = countVisits(
    visits.map((row) => ({
      id: Number(asNumber(row.id)),
      regId: String(row.regId ?? ''),
      providedDate: (row.providedDate as Date | string | null) ?? null,
      gravida: asNumber(row.gravida),
      gp: asNumber(row.gp),
      position: asNumber(row.position),
    }))
  );

  for (let index = 0; index < counted.length; index += ROWS_PER_UPDATE) {
    const chunk = counted.slice(index, index + ROWS_PER_UPDATE);
    const ids = chunk.map((row) => row.id);
    await prisma.$executeRaw`
      UPDATE TBL_ANC
      SET
        ANVISIT = CASE ID ${Prisma.join(
          chunk.map((row) => Prisma.sql`WHEN ${row.id} THEN ${row.visit}`),
          ' '
        )} END,
        ANVISITSKILL = CASE ID ${Prisma.join(
          chunk.map((row) => Prisma.sql`WHEN ${row.id} THEN ${row.visitSkill}`),
          ' '
        )} END,
        ANVTCOUNT = CASE ID ${Prisma.join(
          chunk.map((row) => Prisma.sql`WHEN ${row.id} THEN ${row.vtCount}`),
          ' '
        )} END,
        ANVISITTIMING = CASE ID ${Prisma.join(
          chunk.map((row) => Prisma.sql`WHEN ${row.id} THEN ${row.visitTiming}`),
          ' '
        )} END,
        ANVISITTIMINGSKILL = CASE ID ${Prisma.join(
          chunk.map(
            (row) => Prisma.sql`WHEN ${row.id} THEN ${row.visitTimingSkill}`
          ),
          ' '
        )} END
      WHERE ID IN (${Prisma.join(ids)})
    `;
  }

  const nextCursor = regIds[regIds.length - 1] ?? null;
  const done = women.length < WOMEN_PER_BATCH;
  return {
    totalWomen,
    batchWomen: women.length,
    batchRows: counted.length,
    nextCursor: done ? null : nextCursor,
    done,
  };
}
