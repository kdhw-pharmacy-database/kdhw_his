import 'server-only';
import { unstable_noStore as noStore } from 'next/cache';
import { parseISO, startOfDay, endOfDay, max } from 'date-fns';
import prisma from '@/prisma/client';
import { GetSurgopdSchema } from './validations';

export async function getSurgopds(input: GetSurgopdSchema) {
  noStore();
  // const { page, per_page, sort, title, status, priority, operator, from, to } =
  //   input;
  const page = +input.page;
  const per_page = +input.per_page;
  const sort = (input.sort as string) || 'gmProvidedDate.desc';
  const search = input.gmRegId as string;
  const operator = (input.operator as 'and' | 'or') || 'and';
  const [column, order]: any = sort?.split('.');
  const from = input.from as string;
  const to = input.to as string;

  try {
    const where: any = {
      AND: [
        search ? { gmRegId: { contains: search } } : undefined,
        from && to
          ? {
              gmProvidedDate: {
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

    const [gms, total] = await prisma.$transaction([
      prisma.surgOpd.findMany({
        where,
        skip: (page - 1) * per_page,
        take: per_page,
        orderBy: orderByClause as any,
        include: {
          clinic: true,
          organization: true,
          village: true,
          diagnosis1: true, // Include Diagnosis for gmDx1
          diagnosis2: true, // Include Diagnosis for gmDx2
          diagnosis3: true, // Include Diagnosis for gmDx3
          patient: {
            include: {
              village: { include: { township: true } },
            },
          },
        },
      }),
      prisma.surgOpd.count({
        where,
      }),
    ]);

    return {
      data: gms,
      pageCount: Math.ceil(total / per_page),
    };
  } catch (error) {
    return { data: [], pageCount: 0 };
  }
}
