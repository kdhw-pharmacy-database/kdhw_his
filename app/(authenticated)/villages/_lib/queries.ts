import 'server-only';
import { unstable_noStore as noStore } from 'next/cache';
import { parseISO, startOfDay, endOfDay, max } from 'date-fns';
import prisma from '@/prisma/client';
import { GetVillagesSchema } from './validations';
import { equal } from 'assert';

export async function getVillages(input: GetVillagesSchema) {
  noStore();
  // const { page, per_page, sort, title, status, priority, operator, from, to } =
  //   input;

  const page = +input.page;
  const per_page = +input.per_page;
  const sort = (input.sort as string) || 'villageName.desc';
  const villageName = input.villageName as string;
  const operator = (input.operator as 'and' | 'or') || 'and';
  const [column, order]: any = sort?.split('.');

  try {
    const where: any = {
      AND: [
        // villageName ? { villageName: { contains: villageName } } : undefined,
        villageName
          ? {
              OR: [
                { villageName: { contains: villageName } },
                { villageCode: { contains: villageName } },
              ],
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

    const [villages, total] = await prisma.$transaction([
      prisma.village.findMany({
        where,
        skip: (page - 1) * per_page,
        take: per_page,
        orderBy: orderByClause as any,
      }),
      prisma.village.count({
        where,
      }),
    ]);

    return {
      data: villages,
      pageCount: Math.ceil(total / per_page),
    };
  } catch (error) {
    return { data: [], pageCount: 0 };
  }
}
