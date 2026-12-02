import 'server-only';
import { unstable_noStore as noStore } from 'next/cache';
import { parseISO, startOfDay, endOfDay, max } from 'date-fns';
import prisma from '@/prisma/client';
import { GetIpdSchema } from './validations';

export async function getIpds(input: GetIpdSchema) {
  noStore();
  // const { page, per_page, sort, title, status, priority, operator, from, to } =
  //   input;
  const page = +input.page;
  const per_page = +input.per_page;
  const sort = (input.sort as string) || 'ipdProvidedDate.desc';
  const search = input.ipdRegId as string;
  const operator = (input.operator as 'and' | 'or') || 'and';
  const [column, order]: any = sort?.split('.');
  const from = input.from as string;
  const to = input.to as string;

  try {
    const where: any = {
      AND: [
        search ? { ipdRegId: { contains: search } } : undefined,
        from && to
          ? {
              ipdProvidedDate: {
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
    if (column === 'village') {
      orderByClause = { village: { villageName: order } };
    } else if (column === 'organization') {
      orderByClause = { organization: { orgShortName: order } };
    } else {
      orderByClause = { [column]: order };
    }

    const [ipds, total] = await prisma.$transaction([
      prisma.ipd.findMany({
        where,
        skip: (page - 1) * per_page,
        take: per_page,
        orderBy: orderByClause as any,
        include: {
          clinic: true,
          organization: true,
          village: true,
          diagnosis1: true, // Include Diagnosis for ipdDx1
          diagnosis2: true, // Include Diagnosis for ipdDx2
          diagnosis3: true, // Include Diagnosis for ipdDx3
          patient: {
            include: {
              village: { include: { township: true } },
            },
          },
        },
      }),
      prisma.ipd.count({
        where,
      }),
    ]);

    return {
      data: ipds,
      pageCount: Math.ceil(total / per_page),
    };
  } catch (error) {
    return { data: [], pageCount: 0 };
  }
}
