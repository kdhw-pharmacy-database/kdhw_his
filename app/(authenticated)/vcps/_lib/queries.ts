import 'server-only';
import { unstable_noStore as noStore } from 'next/cache';
import { parseISO, startOfDay, endOfDay, max } from 'date-fns';
import prisma from '@/prisma/client';
import { GetVillageOrgProjsSchema } from './validations';
import { equal } from 'assert';
import { KDHWORGCODE } from '@/lib/constants';

export async function getVillageOrgProjs(input: GetVillageOrgProjsSchema) {
  noStore();
  // const { page, per_page, sort, title, status, priority, operator, from, to } =
  //   input;

  const page = +input.page;
  const per_page = +input.per_page;
  const sort = (input.sort as string) || 'id.desc';
  const name = input.villageCode as string;
  const operator = (input.operator as 'and' | 'or') || 'and';
  const sortableColumns = new Set([
    'id',
    'villageCode',
    'orgCode',
    'projCode',
    'tspCode',
    'clnCode',
    'vopStatus',
    'vopInsert',
    'vopUpdate',
  ]);
  const [sortColumn, sortOrder] = sort.split('.');
  const column = sortableColumns.has(sortColumn) ? sortColumn : 'id';
  const order = sortOrder === 'asc' ? 'asc' : 'desc';
  const from = input.from as string;
  const to = input.to as string;
  const org = KDHWORGCODE;
  try {
    const where: any = {
      AND: [
        {
          OR: [
            { clnCode: { startsWith: 'B' } },
            { clnCode: { startsWith: 'KDHW-' } },
          ],
        },
        name
          ? {
              OR: [
                { clnCode: { contains: name } },
                { villageCode: { contains: name } },
                { clinic: { clnName: { contains: name } } },
                { village: { villageName: { contains: name } } },
              ],
            }
          : undefined,
        // org ? { orgCode: { equals: org } } : undefined,
        from && to
          ? {
              vopInsert: {
                gte: startOfDay(parseISO(from)),
                lte: endOfDay(parseISO(to)),
              },
            }
          : undefined,
      ].filter(Boolean),
    };

    if (operator === 'or') {
      where.OR = where.AND;
      delete where.AND;
    }

    // Handle sorting by nested fields
    let orderByClause: any;
    orderByClause = { [column]: order };

    const [villageOrgProjs, total] = await prisma.$transaction([
      prisma.villageOrgProj.findMany({
        where,
        skip: (page - 1) * per_page,
        take: per_page,
        orderBy: orderByClause,
        include: {
          village: { include: { township: true } },
          clinic: true,
          project: true,
        },
      }),
      prisma.villageOrgProj.count({
        where,
      }),
    ]);

    return {
      data: villageOrgProjs,
      pageCount: Math.ceil(total / per_page),
    };
  } catch (error) {
    return { data: [], pageCount: 0 };
  }
}
