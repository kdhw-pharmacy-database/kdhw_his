import prisma from '@/prisma/client';
import { startOfDay, endOfDay, subDays } from 'date-fns';
import { getCookie } from './serverUtils';

// Define models and their corresponding date columns
const models: Record<
  string,
  { model: any; dateField: string; projectField?: string }
> = {
  anc: {
    model: prisma.anc,
    dateField: 'anProvidedDate',
    projectField: 'anProject',
  },
  pnc: {
    model: prisma.pnc,
    dateField: 'pnProvidedDate',
    projectField: 'pnProject',
  },
  delivery: {
    model: prisma.delivery,
    dateField: 'deliProvidedDate',
    projectField: 'deliProject',
  },
  fp: {
    model: prisma.fp,
    dateField: 'fpProvidedDate',
    projectField: 'fpProject',
  },
  rh: {
    model: prisma.rh,
    dateField: 'rhProvidedDate',
    projectField: 'rhProject',
  },
  gm: {
    model: prisma.gm,
    dateField: 'gmProvidedDate',
    projectField: 'gmProject',
  },
  surgopd: {
    model: prisma.surgOpd,
    dateField: 'gmProvidedDate',
    projectField: 'gmProject',
  },
  medopd: {
    model: prisma.medOpd,
    dateField: 'gmProvidedDate',
    projectField: 'gmProject',
  },
  ipd: {
    model: prisma.ipd,
    dateField: 'ipdProvidedDate',
    projectField: 'ipdProject',
  },
  patient: {
    model: prisma.patient,
    dateField: 'regDate',
  },
};

export async function getStats(service: keyof typeof models) {
  const projectId = await getCookie('projectId');
  const serviceConfig = models[service];
  if (!serviceConfig) throw new Error(`Invalid service: ${service}`);

  const { model, dateField, projectField } = serviceConfig;

  const today = startOfDay(new Date());
  const yesterday = startOfDay(subDays(today, 1));
  const thirtyDaysAgo = startOfDay(subDays(today, 30));
  const lastYear = startOfDay(subDays(today, 365));

  const previousFilters: any = {
    TODAY: {
      [dateField]: { gte: startOfDay(yesterday), lte: endOfDay(yesterday) },
      ...(projectField && { [projectField]: projectId }),
    },
    YESTERDAY: {
      [dateField]: {
        gte: startOfDay(subDays(yesterday, 1)),
        lte: endOfDay(yesterday),
      },
      ...(projectField && { [projectField]: projectId }),
    },
    '30': {
      [dateField]: {
        gte: startOfDay(subDays(thirtyDaysAgo, 30)),
        lte: endOfDay(thirtyDaysAgo),
      },
      ...(projectField && { [projectField]: projectId }),
    },
    '365': {
      [dateField]: {
        gte: startOfDay(subDays(lastYear, 365)),
        lte: endOfDay(lastYear),
      },
      ...(projectField && { [projectField]: projectId }),
    },
  };

  const filters = {
    TODAY: {
      [dateField]: { gte: startOfDay(today), lte: endOfDay(today) },
      ...(projectField && { [projectField]: projectId }),
    },
    YESTERDAY: {
      [dateField]: { gte: startOfDay(yesterday), lte: endOfDay(yesterday) },
      ...(projectField && { [projectField]: projectId }),
    },
    '30': {
      [dateField]: { gte: startOfDay(thirtyDaysAgo), lte: endOfDay(today) },
      ...(projectField && { [projectField]: projectId }),
    },
    '365': {
      [dateField]: { gte: startOfDay(lastYear), lte: endOfDay(today) },
      ...(projectField && { [projectField]: projectId }),
    },
  };

  const stats = await Promise.all(
    Object.entries(filters).map(async ([key, where]) => {
      const count = await model.count({ where });
      const prevCount = await model.count({ where: previousFilters[key] });

      const change =
        prevCount === 0
          ? '0%'
          : `${(((count - prevCount) / prevCount) * 100).toFixed(1)}%`;
      const positive = count >= prevCount;

      return { key, count, change, positive };
    })
  );

  return stats.reduce((acc: any, { key, count, change, positive }) => {
    acc[key.toLowerCase()] = { count, change, positive };
    return acc;
  }, {});
}

//backup code from dashboard page
/*
async function getStats() {
  const today = startOfDay(new Date());
  const yesterday = startOfDay(subDays(today, 1));
  const thirtyDaysAgo = startOfDay(subDays(today, 30));
  const sixtyDaysAgo = startOfDay(subDays(today, 60));
  const lastYear = startOfDay(subDays(today, 365));

  const prevYesterday = startOfDay(subDays(yesterday, 1));
  const prevThirtyDaysAgo = startOfDay(subDays(thirtyDaysAgo, 30));
  const prevSixtyDaysAgo = startOfDay(subDays(sixtyDaysAgo, 60));
  const prevLastYear = startOfDay(subYears(today, 2));

  const mtdStart = startOfMonth(today);
  const qtdStart = startOfQuarter(today);
  const ytdStart = startOfYear(today);

  const prevMtdStart = startOfMonth(subDays(mtdStart, 1));
  const prevQtdStart = startOfQuarter(subDays(qtdStart, 1));
  const prevYtdStart = startOfYear(subDays(ytdStart, 1));

  // Filters using startOfDay / endOfDay for consistency
  const filters = {
    TODAY: { gte: startOfDay(today), lte: endOfDay(today) },
    YESTERDAY: { gte: startOfDay(yesterday), lte: endOfDay(yesterday) },
    '30': { gte: startOfDay(thirtyDaysAgo), lte: endOfDay(today) },
    '60': { gte: startOfDay(sixtyDaysAgo), lte: endOfDay(today) },
    '365': { gte: startOfDay(lastYear), lte: endOfDay(today) },
    MTD: { gte: startOfDay(mtdStart), lte: endOfDay(today) },
    QTD: { gte: startOfDay(qtdStart), lte: endOfDay(today) },
    YTD: { gte: startOfDay(ytdStart), lte: endOfDay(today) },
  };

  // Previous period filters
  const previousFilters: any = {
    TODAY: { gte: startOfDay(yesterday), lte: endOfDay(yesterday) },
    YESTERDAY: { gte: startOfDay(prevYesterday), lte: endOfDay(prevYesterday) },
    '30': { gte: startOfDay(prevThirtyDaysAgo), lte: endOfDay(thirtyDaysAgo) },
    '60': { gte: startOfDay(prevSixtyDaysAgo), lte: endOfDay(sixtyDaysAgo) },
    '365': { gte: startOfDay(prevLastYear), lte: endOfDay(lastYear) },
    MTD: { gte: startOfDay(prevMtdStart), lte: endOfDay(mtdStart) },
    QTD: { gte: startOfDay(prevQtdStart), lte: endOfDay(qtdStart) },
    YTD: { gte: startOfDay(prevYtdStart), lte: endOfDay(ytdStart) },
  };

  const stats = await Promise.all(
    Object.entries(filters).map(async ([key, where]) => {
      const count = await prisma.anc.count({
        where: { anProvidedDate: where },
      });
      const prevCount = await prisma.anc.count({
        where: { anProvidedDate: previousFilters[key] },
      });

      const change =
        prevCount === 0
          ? '0%'
          : `${(((count - prevCount) / prevCount) * 100).toFixed(1)}%`;
      const positive = count >= prevCount;

      return { key, count, change, positive };
    })
  );

  return stats.reduce((acc: any, { key, count, change, positive }) => {
    acc[key.toLowerCase()] = { count, change, positive };
    return acc;
  }, {});
}
*/
