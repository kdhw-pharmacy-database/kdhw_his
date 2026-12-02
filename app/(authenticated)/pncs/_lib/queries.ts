import 'server-only';
import { unstable_noStore as noStore } from 'next/cache';
import { parseISO, startOfDay, endOfDay, max } from 'date-fns';
import prisma from '@/prisma/client';
import { GetPncsSchema } from './validations';
import { getCookie } from '@/lib/serverUtils';

export async function getPncs(input: GetPncsSchema) {
  noStore();
  // const { page, per_page, sort, title, status, priority, operator, from, to } =
  //   input;
  const page = +input.page;
  const per_page = +input.per_page;
  const sort = (input.sort as string) || 'pnProvidedDate.desc';
  const search = input.pnRegId as string;
  const operator = (input.operator as 'and' | 'or') || 'and';
  const [column, order]: any = sort?.split('.');
  const from = input.from as string;
  const to = input.to as string;

  const townships = input.townships ? input.townships.split(',') : [];
  const clinics = input.clinics ? input.clinics.split(',') : [];
  try {
    const where: any = {
      AND: [
        search ? { pnRegId: { contains: search } } : undefined,
        from && to
          ? {
              pnProvidedDate: {
                gte: startOfDay(parseISO(from)),
                lte: endOfDay(parseISO(to)),
              },
            }
          : undefined,
        townships?.length ? { pnTsp: { in: townships } } : undefined, // Filter by townships
        clinics?.length ? { pnClnId: { in: clinics } } : undefined, // Filter by clinics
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

    const [pncs, total] = await prisma.$transaction([
      prisma.pnc.findMany({
        where,
        skip: (page - 1) * per_page,
        take: per_page,
        orderBy: orderByClause as any,
        include: {
          clinic: true,
          organization: true,
          village: true,
          patient: {
            include: {
              village: { include: { township: true } },
            },
          },
        },
      }),
      prisma.pnc.count({
        where,
      }),
    ]);

    return {
      data: pncs,
      pageCount: Math.ceil(total / per_page),
    };
  } catch (error) {
    return { data: [], pageCount: 0 };
  }
}
