import 'server-only';

import prisma from '@/prisma/client';
import type {
  DuplicateDetail,
  DuplicateRange,
  DuplicateRow,
  DuplicateServiceKey,
} from '@/lib/duplicate-types';

export type {
  DuplicateDetail,
  DuplicateRange,
  DuplicateRow,
  DuplicateServiceKey,
};

type ServiceDef = {
  key: DuplicateServiceKey;
  label: string;
  table: string;
  reg: string;
  date: string;
  project: string;
  dx?: string;
  insert: string;
  tx?: string;
  status: string;
  labSource: string;
};

const services: ServiceDef[] = [
  {
    key: 'gm',
    label: 'GM',
    table: 'TBL_GM',
    reg: 'GMREGID',
    date: 'GMPROVIDEDDATE',
    project: 'GMPROJECT',
    dx: 'GMDX1',
    insert: 'GMINSERT',
    tx: 'GMTX',
    status: 'GMSTATUS',
    labSource: 'gm',
  },
  {
    key: 'medopd',
    label: 'Medical OPD',
    table: 'TBL_MEDOPD',
    reg: 'GMREGID',
    date: 'GMPROVIDEDDATE',
    project: 'GMPROJECT',
    dx: 'GMDX1',
    insert: 'GMINSERT',
    tx: 'GMTX',
    status: 'GMSTATUS',
    labSource: 'medopd',
  },
  {
    key: 'surgopd',
    label: 'Surgery OPD',
    table: 'TBL_SURGOPD',
    reg: 'GMREGID',
    date: 'GMPROVIDEDDATE',
    project: 'GMPROJECT',
    dx: 'GMDX1',
    insert: 'GMINSERT',
    tx: 'GMTX',
    status: 'GMSTATUS',
    labSource: 'surgopd',
  },
  {
    key: 'anc',
    label: 'ANC',
    table: 'TBL_ANC',
    reg: 'ANREGID',
    date: 'ANPROVIDEDDATE',
    project: 'ANPROJECT',
    insert: 'ANINSERT',
    status: 'ANSTATUS',
    labSource: 'an',
  },
  {
    key: 'pnc',
    label: 'PNC',
    table: 'TBL_PNC',
    reg: 'PNREGID',
    date: 'PNPROVIDEDDATE',
    project: 'PNPROJECT',
    insert: 'PNINSERT',
    status: 'PNSTATUS',
    labSource: 'pn',
  },
  {
    key: 'delivery',
    label: 'Delivery',
    table: 'TBL_DELIVERY',
    reg: 'DELIREGID',
    date: 'DELIPROVIDEDDATE',
    project: 'DELIPROJECT',
    insert: 'DELIINSERT',
    status: 'DELISTATUS',
    labSource: 'deli',
  },
  {
    key: 'fp',
    label: 'FP',
    table: 'TBL_FP',
    reg: 'FPREGID',
    date: 'FPPROVIDEDDATE',
    project: 'FPPROJECT',
    insert: 'FPINSERT',
    status: 'FPSTATUS',
    labSource: 'fp',
  },
  {
    key: 'rh',
    label: 'RH',
    table: 'TBL_RH',
    reg: 'RHREGID',
    date: 'RHPROVIDEDDATE',
    project: 'RHPROJECT',
    insert: 'RHINSERT',
    status: 'RHSTATUS',
    labSource: 'rh',
  },
  {
    key: 'ipd',
    label: 'IPD',
    table: 'TBL_IPD',
    reg: 'IPDREGID',
    date: 'IPDPROVIDEDDATE',
    project: 'IPDPROJECT',
    insert: 'IPDINSERT',
    status: 'IPDSTATUS',
    labSource: 'ipd',
  },
];

const scanProjectNames = [
  'SDC',
  'SPP',
  'REACH',
  'OtherProject',
  'Secondary Level',
  'CHAIN',
];

function sqlDate(value?: string | null) {
  if (!value) return null;
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : null;
}

function asNumber(value: unknown) {
  if (typeof value === 'bigint') return Number(value);
  if (typeof value === 'number') return value;
  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
}

function quote(column: string) {
  return `\`${column}\``;
}

function sqlText(value?: string | null) {
  if (!value) return null;
  return value.replace(/'/g, '');
}

function dateFilter(column: string, from: string | null, to: string | null) {
  const parts: string[] = [];
  if (from) parts.push(`${quote(column)} >= '${from}'`);
  if (to) parts.push(`${quote(column)} <= '${to}'`);
  return parts;
}

function groupColumns(service: ServiceDef) {
  return [service.reg, service.date, service.dx]
    .filter((column): column is string => Boolean(column))
    .map(quote)
    .join(', ');
}

function serviceByKey(key: string) {
  return services.find((service) => service.key === key);
}

async function allowedProjectId(projectId?: string | null) {
  const id = sqlText(projectId);
  if (!id) return null;
  const project = await prisma.project.findFirst({
    where: {
      projectId: id,
      projectName: { in: [...scanProjectNames] },
    },
    select: { projectId: true },
  });
  return project?.projectId ?? null;
}

function serviceWhere(
  service: ServiceDef,
  from: string | null,
  to: string | null,
  projectId: string | null
) {
  const parts = [
    `(${quote(service.status)} IS NULL OR ${quote(service.status)} <> 3)`,
    ...dateFilter(service.date, from, to),
  ];
  if (projectId) {
    parts.push(`${quote(service.project)} = '${projectId}'`);
  }
  return parts.length ? `WHERE ${parts.join(' AND ')}` : '';
}

export function duplicateServices() {
  return services.map((service) => ({
    key: service.key,
    label: service.label,
    includesDiagnosis: Boolean(service.dx),
  }));
}

export async function scanDuplicates(range: DuplicateRange = {}) {
  const from = sqlDate(range.from);
  const to = sqlDate(range.to);
  const projectId = await allowedProjectId(range.projectId);
  const rows: DuplicateRow[] = [];

  for (const service of services) {
    const whereSql = serviceWhere(service, from, to, projectId);
    const grouped = await prisma.$queryRawUnsafe<
      { groupCount: unknown; extra: unknown }[]
    >(
      `SELECT COUNT(*) AS groupCount, COALESCE(SUM(cnt - 1), 0) AS extra
       FROM (
         SELECT COUNT(*) AS cnt
         FROM ${quote(service.table)}
         ${whereSql}
         GROUP BY ${groupColumns(service)}
         HAVING COUNT(*) > 1
       ) d`
    );

    let orphanLabs = 0;
    if (!projectId) {
      const labWhere = [
        `l.LABSSOURCE = '${service.labSource}'`,
        ...dateFilter('LABPROVIDEDDATE', from, to),
        `NOT EXISTS (SELECT 1 FROM ${quote(service.table)} j WHERE j.ID = l.ID)`,
      ];
      const orphans = await prisma.$queryRawUnsafe<{ orphan: unknown }[]>(
        `SELECT COUNT(*) AS orphan
         FROM TBL_LAB l
         WHERE ${labWhere.join(' AND ')}`
      );
      orphanLabs = asNumber(orphans[0]?.orphan);
    }

    rows.push({
      key: service.key,
      label: service.label,
      groups: asNumber(grouped[0]?.groupCount),
      extraRows: asNumber(grouped[0]?.extra),
      orphanLabs,
    });
  }

  return { from, to, projectId, rows };
}

function formatWhen(value: unknown, withTime: boolean) {
  if (value == null || value === '') return '';
  const date = value instanceof Date ? value : new Date(String(value));
  if (Number.isNaN(date.getTime())) return String(value);
  if (!withTime) return date.toLocaleDateString();
  return date.toLocaleString();
}

export async function listDuplicateDetails(
  key: DuplicateServiceKey,
  range: DuplicateRange = {}
) {
  const service = serviceByKey(key);
  if (!service) {
    throw new Error('Unknown service');
  }

  const from = sqlDate(range.from);
  const to = sqlDate(range.to);
  const projectId = await allowedProjectId(range.projectId);
  const whereSql = serviceWhere(service, from, to, projectId);
  const treatmentSql = service.tx
    ? `${quote(service.tx)} AS treatment`
    : `NULL AS treatment`;
  const found = await prisma.$queryRawUnsafe<Record<string, unknown>[]>(
    `SELECT id, regId, providedDate, insertedDate, treatment, rn
     FROM (
       SELECT
         ID AS id,
         ${quote(service.reg)} AS regId,
         ${quote(service.date)} AS providedDate,
         ${quote(service.insert)} AS insertedDate,
         ${treatmentSql},
         ROW_NUMBER() OVER (
           PARTITION BY ${groupColumns(service)}
           ORDER BY ID
         ) AS rn,
         COUNT(*) OVER (
           PARTITION BY ${groupColumns(service)}
         ) AS groupSize
       FROM ${quote(service.table)}
       ${whereSql}
     ) d
     WHERE groupSize > 1
     ORDER BY regId, providedDate, id
     LIMIT 500`
  );

  const rows: DuplicateDetail[] = found.map((row) => ({
    id: asNumber(row.id ?? row.ID),
    regId: String(row.regId ?? row.REGID ?? ''),
    providedDate: formatWhen(row.providedDate ?? row.PROVIDEDDATE, false),
    insertedDate: formatWhen(row.insertedDate ?? row.INSERTEDDATE, true),
    treatment: String(row.treatment ?? row.TREATMENT ?? ''),
    remove: asNumber(row.rn ?? row.RN) > 1,
  }));

  return {
    label: service.label,
    showTreatment: Boolean(service.tx),
    truncated: rows.length >= 500,
    rows,
  };
}

export async function softDeleteDuplicateRow(
  key: DuplicateServiceKey,
  id: number,
  range: DuplicateRange = {}
) {
  const service = serviceByKey(key);
  if (!service) {
    throw new Error('Unknown service');
  }
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error('Unknown record');
  }

  const from = sqlDate(range.from);
  const to = sqlDate(range.to);
  const projectId = await allowedProjectId(range.projectId);
  const whereSql = serviceWhere(service, from, to, projectId);
  const found = await prisma.$queryRawUnsafe<Record<string, unknown>[]>(
    `SELECT id FROM (
       SELECT
         ID AS id,
         COUNT(*) OVER (
           PARTITION BY ${groupColumns(service)}
         ) AS groupSize
       FROM ${quote(service.table)}
       ${whereSql}
     ) d
     WHERE id = ${id} AND groupSize > 1`
  );
  if (found.length === 0) {
    throw new Error('This row is not an open duplicate');
  }

  const updated = await updateStatus(service.table, service.status, [id]);
  if (updated === 0) {
    throw new Error('This row was not updated');
  }
  return { id, updated };
}

async function idsToDelete(sql: string) {
  const found = await prisma.$queryRawUnsafe<Record<string, unknown>[]>(sql);
  return found
    .map((row) => asNumber(row.ID ?? row.id))
    .filter((id) => id > 0);
}

async function deleteIds(table: string, ids: number[], labSource?: string) {
  let removed = 0;
  const sourceSql = labSource ? ` AND LABSSOURCE = '${labSource}'` : '';
  for (let index = 0; index < ids.length; index += 500) {
    const chunk = ids.slice(index, index + 500);
    removed += await prisma.$executeRawUnsafe(
      `DELETE FROM ${quote(table)} WHERE ID IN (${chunk.join(',')})${sourceSql}`
    );
  }
  return removed;
}

async function updateStatus(table: string, statusColumn: string, ids: number[]) {
  let updated = 0;
  for (let index = 0; index < ids.length; index += 500) {
    const chunk = ids.slice(index, index + 500);
    updated += await prisma.$executeRawUnsafe(
      `UPDATE ${quote(table)} SET ${quote(statusColumn)} = 3 WHERE ID IN (${chunk.join(',')})`
    );
  }
  return updated;
}

export async function cleanDuplicates(
  key: DuplicateServiceKey,
  range: DuplicateRange = {},
  mode: 'soft' | 'hard' = 'soft'
) {
  const service = serviceByKey(key);
  if (!service) {
    throw new Error('Unknown service');
  }

  const from = sqlDate(range.from);
  const to = sqlDate(range.to);
  const projectId = await allowedProjectId(range.projectId);
  const whereSql = serviceWhere(service, from, to, projectId);
  const duplicateIds = await idsToDelete(
    `SELECT ID FROM (
       SELECT ID,
         ROW_NUMBER() OVER (
           PARTITION BY ${groupColumns(service)}
           ORDER BY ID
         ) AS rn
       FROM ${quote(service.table)}
       ${whereSql}
     ) d
     WHERE rn > 1`
  );

  const removedCopyLabs =
    mode === 'hard'
      ? await deleteIds('TBL_LAB', duplicateIds, service.labSource)
      : 0;
  const removedRows =
    mode === 'hard'
      ? await deleteIds(service.table, duplicateIds)
      : await updateStatus(service.table, service.status, duplicateIds);

  let removedOrphans = 0;
  if (mode === 'hard' && !projectId) {
    const labWhere = [
      `l.LABSSOURCE = '${service.labSource}'`,
      ...dateFilter('LABPROVIDEDDATE', from, to),
      `NOT EXISTS (SELECT 1 FROM ${quote(service.table)} j WHERE j.ID = l.ID)`,
    ];
    const orphanIds = await idsToDelete(
      `SELECT l.ID AS ID
       FROM TBL_LAB l
       WHERE ${labWhere.join(' AND ')}`
    );
    removedOrphans = await deleteIds('TBL_LAB', orphanIds, service.labSource);
  }

  return {
    key: service.key,
    label: service.label,
    removedRows,
    removedLabs: removedCopyLabs + removedOrphans,
  };
}
