import 'server-only';
import { unstable_noStore as noStore } from 'next/cache';
import { parseISO, startOfDay, endOfDay, max } from 'date-fns';
import prisma from '@/prisma/client';
import { GetFpSchema } from './validations';
import { getCookie } from '@/lib/serverUtils';

export async function getFps(input: GetFpSchema) {
  noStore();
  // const { page, per_page, sort, title, status, priority, operator, from, to } =
  //   input;
  const page = +input.page;
  const per_page = +input.per_page;
  const sort = (input.sort as string) || 'fpProvidedDate.desc';
  const search = input.fpRegId as string;
  const operator = (input.operator as 'and' | 'or') || 'and';
  const [column, order]: any = sort?.split('.');
  const from = input.from as string;
  const to = input.to as string;
  const townships = input.townships ? input.townships.split(',') : [];
  const clinics = input.clinics ? input.clinics.split(',') : [];
  try {
    const where: any = {
      AND: [
        search ? { fpRegId: { contains: search } } : undefined,
        from && to
          ? {
              fpProvidedDate: {
                gte: startOfDay(parseISO(from)),
                lte: endOfDay(parseISO(to)),
              },
            }
          : undefined,
        townships?.length ? { fpTsp: { in: townships } } : undefined, // Filter by townships
        clinics?.length ? { fpClnId: { in: clinics } } : undefined,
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

    const [fps, total] = await prisma.$transaction([
      prisma.fp.findMany({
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
      prisma.fp.count({
        where,
      }),
    ]);

    return {
      data: fps,
      pageCount: Math.ceil(total / per_page),
    };
  } catch (error) {
    return { data: [], pageCount: 0 };
  }
}
