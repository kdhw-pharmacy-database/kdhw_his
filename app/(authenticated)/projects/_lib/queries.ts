import 'server-only';
import { unstable_noStore as noStore } from 'next/cache';
import prisma from '@/prisma/client';
import { GetProjectsSchema } from './validations';

export async function getProjects(input: GetProjectsSchema) {
  noStore();

  const page = +input.page;
  const per_page = +input.per_page;
  const sort = (input.sort as string) || 'projectName.desc';
  const projectName = input.projectName as string;
  const operator = (input.operator as 'and' | 'or') || 'and';
  const [column, order]: any = sort?.split('.');
  const from = input.from as string;
  const to = input.to as string;

  try {
    const where: any = {
      AND: [
        projectName ? { projectName: { contains: projectName } } : undefined,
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
    const [projects, total] = await prisma.$transaction([
      prisma.project.findMany({
        where,
        skip: (page - 1) * per_page,
        take: per_page,
        orderBy: orderByClause as any,
      }),
      prisma.project.count({
        where,
      }),
    ]);

    return {
      data: projects,
      pageCount: Math.ceil(total / per_page),
    };
  } catch (error) {
    return { data: [], pageCount: 0 };
  }
}
