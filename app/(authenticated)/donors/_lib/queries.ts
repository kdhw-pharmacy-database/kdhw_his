import 'server-only';
import { unstable_noStore as noStore } from 'next/cache';
import { parseISO, startOfDay, endOfDay, max } from 'date-fns';
import prisma from '@/prisma/client';
import { GetDonorsSchema } from './validations';
import { equal } from 'assert';

export async function getDonors(input: GetDonorsSchema) {
  noStore();
  // const { page, per_page, sort, title, status, priority, operator, from, to } =
  //   input;

  const page = +input.page;
  const per_page = +input.per_page;
  const sort = (input.sort as string) || 'donorName.desc';
  const donorName = input.donorName as string;
  const operator = (input.operator as 'and' | 'or') || 'and';
  const [column, order]: any = sort?.split('.');
  const from = input.from as string;
  const to = input.to as string;

  try {
    const where: any = {
      AND: [
        donorName ? { donorName: { contains: donorName } } : undefined,
        // from && to
        //   ? {
        //       createdDate: {
        //         gte: startOfDay(parseISO(from)),
        //         lte: endOfDay(parseISO(to)),
        //       },
        //     }
        //   : undefined,
      ].filter(Boolean),
    };

    if (operator === 'or') {
      where.OR = where.AND;
      delete where.AND;
    }

    // Handle sorting by nested fields
    let orderByClause: any;
    orderByClause = { [column]: order };
    const [donors, total] = await prisma.$transaction([
      prisma.donor.findMany({
        where,
        skip: (page - 1) * per_page,
        take: per_page,
        orderBy: orderByClause as any,
      }),
      prisma.donor.count({
        where,
      }),
    ]);

    return {
      data: donors,
      pageCount: Math.ceil(total / per_page),
    };
  } catch (error) {
    return { data: [], pageCount: 0 };
  }
}
