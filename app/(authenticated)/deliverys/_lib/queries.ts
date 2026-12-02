import 'server-only';
import { unstable_noStore as noStore } from 'next/cache';
import { parseISO, startOfDay, endOfDay, max } from 'date-fns';
import prisma from '@/prisma/client';
import { GetDeliverysSchema } from './validations';
import { getCookie } from '@/lib/serverUtils';

export async function getDeliverys(input: GetDeliverysSchema) {
  noStore();
  // const { page, per_page, sort, title, status, priority, operator, from, to } =
  //   input;
  const page = +input.page;
  const per_page = +input.per_page;
  const sort = (input.sort as string) || 'deliProvidedDate.desc';
  const search = input.deliRegId as string;
  const operator = (input.operator as 'and' | 'or') || 'and';
  const [column, order]: any = sort?.split('.');
  const from = input.from as string;
  const to = input.to as string;
  const townships = input.townships ? input.townships.split(',') : [];
  const clinics = input.clinics ? input.clinics.split(',') : [];
  try {
    const where: any = {
      AND: [
        search ? { deliRegId: { contains: search } } : undefined,
        from && to
          ? {
              deliProvidedDate: {
                gte: startOfDay(parseISO(from)),
                lte: endOfDay(parseISO(to)),
              },
            }
          : undefined,
        townships?.length ? { deliTsp: { in: townships } } : undefined, // Filter by townships
        clinics?.length ? { deliClnId: { in: clinics } } : undefined, // Filter by clinics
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

    const [deliverys, total] = await prisma.$transaction([
      prisma.delivery.findMany({
        where,
        skip: (page - 1) * per_page,
        take: per_page,
        orderBy: orderByClause as any,
        include: {
          clinic: true,
          // organization: true,
          // project: true,
          village: true,
          patient: {
            include: {
              village: { include: { township: true } },
            },
          },
        },
      }),
      prisma.delivery.count({
        where,
      }),
    ]);

    return {
      data: deliverys,
      pageCount: Math.ceil(total / per_page),
    };
  } catch (error) {
    return { data: [], pageCount: 0 };
  }
}
