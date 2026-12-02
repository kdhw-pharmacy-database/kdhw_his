'use server';

import { formatedLocalDate } from '@/lib/utils';
import prisma from '@/prisma/client';
import { subDays, startOfDay } from 'date-fns';

const columnMap: Record<
  string,
  { table: string; userCol: string; dateCol: string; projectCol: string }
> = {
  ANC: { table: 'TBL_ANC', userCol: 'ANUSRLOGIN', dateCol: 'ANINSERT', projectCol: 'ANPROJECT' },
  PNC: { table: 'TBL_PNC', userCol: 'PNUSRLOGIN', dateCol: 'PNINSERT', projectCol: 'PNPROJECT' },
  DELI: { table: 'TBL_DELIVERY', userCol: 'DELIUSRLOGIN', dateCol: 'DELIINSERT', projectCol: 'DELIPROJECT' },
  FP: { table: 'TBL_FP', userCol: 'FPUSRLOGIN', dateCol: 'FPINSERT', projectCol: 'FPPROJECT' },
  RH: { table: 'TBL_RH', userCol: 'RHUSRLOGIN', dateCol: 'RHINSERT', projectCol: 'RHPROJECT' },
  GM: { table: 'TBL_GM', userCol: 'GMUSRLOGIN', dateCol: 'GMINSERT', projectCol: 'GMPROJECT' },
  SURG: { table: 'TBL_SURGOPD', userCol: 'GMUSRLOGIN', dateCol: 'GMINSERT', projectCol: 'GMPROJECT' },
  MEDOPD: { table: 'TBL_MEDOPD', userCol: 'GMUSRLOGIN', dateCol: 'GMINSERT', projectCol: 'GMPROJECT' },
  IPD: { table: 'TBL_IPD', userCol: 'IPDUSRLOGIN', dateCol: 'IPDINSERT', projectCol: 'IPDPROJECT' },
  REG: { table: 'TBL_REG', userCol: 'REGUSRLOGIN', dateCol: 'REGINSERT', projectCol: 'REGJOB' },
};

function isAnyProject(project: string) {
  return project === 'ANY';
}

function getFromDate(option: string): Date {
  const now = new Date();
  switch (option) {
    case 'TODAY': return startOfDay(now);
    case 'YESTERDAY': return startOfDay(subDays(now, 1));
    case '7': return subDays(now, 7);
    case '30': return subDays(now, 30);
    case '60': return subDays(now, 60);
    case '365': return subDays(now, 365);
    default: return startOfDay(now);
  }
}

// Fetch per-user insertion counts for a specific service
export async function fetchUserInsertedData(
  project: string,
  timeRange: string,
  tab: string
) {
  if (!project || typeof project !== 'string') return [];

  const mapping = columnMap[tab.toUpperCase()];
  if (!mapping) return [];

  const { table, userCol, dateCol, projectCol } = mapping;
  const fromDate = formatedLocalDate(getFromDate(timeRange));

  try {
    let result = [];
    if (projectCol !== '-' && !isAnyProject(project)) {
      result = await prisma.$queryRawUnsafe<any[]>(
        `SELECT ${userCol} as username, COUNT(*) as insertedCount
         FROM ${table}
         WHERE ${dateCol} >= ? AND ${projectCol} = ?
         GROUP BY ${userCol}
         ORDER BY insertedCount DESC`,
        fromDate, project
      );
    } else {
      result = await prisma.$queryRawUnsafe<any[]>(
        `SELECT ${userCol} as username, COUNT(*) as insertedCount
         FROM ${table}
         WHERE ${dateCol} >= ?
         GROUP BY ${userCol}
         ORDER BY insertedCount DESC`,
        fromDate
      );
    }
    return result.map((row) => ({
      username: row.username || 'Unknown',
      insertedCount: Number(row.insertedCount),
    }));
  } catch {
    return [];
  }
}

// Fetch summary across ALL services for a project/time period
export async function fetchServiceSummary(project: string, timeRange: string) {
  if (!project) return [];

  const fromDate = formatedLocalDate(getFromDate(timeRange));
  const results: { service: string; totalRecords: number; activeUsers: number }[] = [];

  for (const [service, mapping] of Object.entries(columnMap)) {
    const { table, userCol, dateCol, projectCol } = mapping;
    try {
      let rows: any[];
      if (projectCol !== '-' && !isAnyProject(project)) {
        rows = await prisma.$queryRawUnsafe<any[]>(
          `SELECT COUNT(*) as total, COUNT(DISTINCT ${userCol}) as users
           FROM ${table}
           WHERE ${dateCol} >= ? AND ${projectCol} = ?`,
          fromDate, project
        );
      } else {
        rows = await prisma.$queryRawUnsafe<any[]>(
          `SELECT COUNT(*) as total, COUNT(DISTINCT ${userCol}) as users
           FROM ${table}
           WHERE ${dateCol} >= ?`,
          fromDate
        );
      }
      const row = rows[0];
      if (row && Number(row.total) > 0) {
        results.push({
          service,
          totalRecords: Number(row.total),
          activeUsers: Number(row.users),
        });
      }
    } catch {
      // skip failed queries
    }
  }

  return results;
}

// Fetch daily insertion counts across all services for line chart
export async function fetchDailyInsertionTrend(project: string, timeRange: string) {
  if (!project) return [];

  const fromDate = formatedLocalDate(getFromDate(timeRange));
  const dailyMap = new Map<string, number>();

  for (const [service, mapping] of Object.entries(columnMap)) {
    const { table, dateCol, projectCol } = mapping;
    try {
      let rows: any[];
      if (projectCol !== '-' && !isAnyProject(project)) {
        rows = await prisma.$queryRawUnsafe<any[]>(
          `SELECT DATE(${dateCol}) as insertDate, COUNT(*) as cnt
           FROM ${table}
           WHERE ${dateCol} >= ? AND ${projectCol} = ?
           GROUP BY DATE(${dateCol})
           ORDER BY insertDate`,
          fromDate, project
        );
      } else {
        rows = await prisma.$queryRawUnsafe<any[]>(
          `SELECT DATE(${dateCol}) as insertDate, COUNT(*) as cnt
           FROM ${table}
           WHERE ${dateCol} >= ?
           GROUP BY DATE(${dateCol})
           ORDER BY insertDate`,
          fromDate
        );
      }
      for (const row of rows) {
        const dateStr = row.insertDate instanceof Date
          ? row.insertDate.toISOString().split('T')[0]
          : String(row.insertDate);
        const existing = dailyMap.get(dateStr) || 0;
        dailyMap.set(dateStr, existing + Number(row.cnt));
      }
    } catch {
      // skip
    }
  }

  return Array.from(dailyMap.entries())
    .map(([date, count]) => ({ date, count }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

// Fetch all users' total insertions across all services
export async function fetchUserKPI(project: string, timeRange: string) {
  if (!project) return [];

  const fromDate = formatedLocalDate(getFromDate(timeRange));
  const userMap = new Map<string, { total: number; services: string[] }>();

  for (const [service, mapping] of Object.entries(columnMap)) {
    const { table, userCol, dateCol, projectCol } = mapping;
    try {
      let rows: any[];
      if (projectCol !== '-' && !isAnyProject(project)) {
        rows = await prisma.$queryRawUnsafe<any[]>(
          `SELECT ${userCol} as username, COUNT(*) as cnt
           FROM ${table}
           WHERE ${dateCol} >= ? AND ${projectCol} = ?
           GROUP BY ${userCol}`,
          fromDate, project
        );
      } else {
        rows = await prisma.$queryRawUnsafe<any[]>(
          `SELECT ${userCol} as username, COUNT(*) as cnt
           FROM ${table}
           WHERE ${dateCol} >= ?
           GROUP BY ${userCol}`,
          fromDate
        );
      }
      for (const row of rows) {
        const name = row.username || 'Unknown';
        const existing = userMap.get(name) || { total: 0, services: [] };
        existing.total += Number(row.cnt);
        if (!existing.services.includes(service)) existing.services.push(service);
        userMap.set(name, existing);
      }
    } catch {
      // skip
    }
  }

  return Array.from(userMap.entries())
    .map(([username, data]) => ({
      username,
      totalRecords: data.total,
      servicesCount: data.services.length,
      services: data.services.join(', '),
    }))
    .sort((a, b) => b.totalRecords - a.totalRecords);
}


// Fetch detailed user breakdown: how many records each user inserted per project per service
export async function fetchUserDetailedBreakdown(timeRange: string) {
  const fromDate = formatedLocalDate(getFromDate(timeRange));

  // Fetch project name mapping
  const projects = await prisma.project.findMany({
    select: { projectId: true, projectName: true },
  });
  const projectMap = Object.fromEntries(
    projects.map((p) => [p.projectId, p.projectName])
  );

  const results: {
    username: string;
    service: string;
    project: string;
    count: number;
  }[] = [];

  for (const [service, mapping] of Object.entries(columnMap)) {
    const { table, userCol, dateCol, projectCol } = mapping;
    try {
      let rows: any[];
      if (projectCol !== '-') {
        rows = await prisma.$queryRawUnsafe<any[]>(
          `SELECT ${userCol} as username, ${projectCol} as project, COUNT(*) as cnt
           FROM ${table}
           WHERE ${dateCol} >= ?
           GROUP BY ${userCol}, ${projectCol}
           ORDER BY cnt DESC`,
          fromDate
        );
      } else {
        rows = await prisma.$queryRawUnsafe<any[]>(
          `SELECT ${userCol} as username, COUNT(*) as cnt
           FROM ${table}
           WHERE ${dateCol} >= ?
           GROUP BY ${userCol}
           ORDER BY cnt DESC`,
          fromDate
        );
      }
      for (const row of rows) {
        if (!row.username) continue;
        const projCode = row.project || '-';
        results.push({
          username: row.username,
          service,
          project: projectMap[projCode] || projCode,
          count: Number(row.cnt),
        });
      }
    } catch {
      // skip
    }
  }

  return results;
}
