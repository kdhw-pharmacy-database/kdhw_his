import 'server-only';
import { unstable_noStore as noStore } from 'next/cache';
import { parseISO, startOfDay, endOfDay, max } from 'date-fns';
import prisma from '@/prisma/client';
import { GetRhSchema } from './validations';
import { getCookie } from '@/lib/serverUtils';

export async function getRhs(input: GetRhSchema) {
  noStore();
  // const { page, per_page, sort, title, status, priority, operator, from, to } =
  //   input;
  const page = +input.page;
  const per_page = +input.per_page;
  const sort = (input.sort as string) || 'rhProvidedDate.desc';
  const search = input.rhRegId as string;
  const operator = (input.operator as 'and' | 'or') || 'and';
  const [column, order]: any = sort?.split('.');
  const from = input.from as string;
  const to = input.to as string;

  const townships = input.townships ? input.townships.split(',') : [];
  const clinics = input.clinics ? input.clinics.split(',') : [];
  try {
    const where: any = {
      AND: [
        search ? { rhRegId: { contains: search } } : undefined,
        from && to
          ? {
              rhProvidedDate: {
                gte: startOfDay(parseISO(from)),
                lte: endOfDay(parseISO(to)),
              },
            }
          : undefined,
        townships?.length ? { rhTsp: { in: townships } } : undefined, // Filter by townships
        clinics?.length ? { rhClnId: { in: clinics } } : undefined,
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

    const [rhs, total] = await prisma.$transaction([
      prisma.rh.findMany({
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
      prisma.rh.count({
        where,
      }),
    ]);

    return {
      data: rhs,
      pageCount: Math.ceil(total / per_page),
    };
  } catch (error) {
    return { data: [], pageCount: 0 };
  }
}
