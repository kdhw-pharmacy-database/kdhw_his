import 'server-only';
import { unstable_noStore as noStore } from 'next/cache';
import { parseISO, startOfDay, endOfDay, max } from 'date-fns';
import prisma from '@/prisma/client';
import { GetClinicsSchema } from './validations';
import { equal } from 'assert';

export async function getClinics(input: GetClinicsSchema) {
  noStore();
  // const { page, per_page, sort, title, status, priority, operator, from, to } =
  //   input;

  const page = +input.page;
  const per_page = +input.per_page;
  const sort = (input.sort as string) || 'clnName.desc';
  const clnName = input.clnName as string;
  const operator = (input.operator as 'and' | 'or') || 'and';
  const [column, order]: any = sort?.split('.');

  try {
    const where: any = {
      AND: [
        {
          OR: [
            { clnId: { startsWith: 'B' } },
            { clnId: { startsWith: 'KDHW-' } },
          ],
        },
        clnName
          ? {
              OR: [
                { clnName: { contains: clnName } },
                { clnId: { contains: clnName } },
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
    const [clinics, total] = await prisma.$transaction([
      prisma.clinic.findMany({
        where,
        skip: (page - 1) * per_page,
        take: per_page,
        orderBy: orderByClause as any,
      }),
      prisma.clinic.count({
        where,
      }),
    ]);

    return {
      data: clinics,
      pageCount: Math.ceil(total / per_page),
    };
  } catch (error) {
    return { data: [], pageCount: 0 };
  }
}
