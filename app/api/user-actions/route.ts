import prisma from '@/prisma/client';
import { type NextRequest, NextResponse } from 'next/server';

// This would be replaced with your actual database query
// using Prisma or another ORM
async function getUserActions(
  page = 1,
  limit = 10,
  search = '',
  actionType = ''
) {
  // Mock implementation - replace with actual database query
  //   const actionData = Array.from({ length: 50 }, (_, i) => ({
  //     id: i + 1,
  //     userId: Math.floor(Math.random() * 10) + 1,
  //     userName: `User ${Math.floor(Math.random() * 10) + 1}`,
  //     action: [
  //       'Created a new project',
  //       'Updated profile information',
  //       'Deleted a task',
  //       'Added a team member',
  //       'Changed settings',
  //     ][Math.floor(Math.random() * 5)],
  //     actionType: ['create', 'update', 'delete', 'read'][
  //       Math.floor(Math.random() * 4)
  //     ],
  //     createdAt: new Date(
  //       Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000
  //     ),
  //     updatedAt: new Date(),
  //   }));
  // const actionData = await prisma.userActionRecord.findMany({
  //   orderBy: { createdAt: 'desc' },
  // });
  // // Filter by action type if provided
  // let filteredData = actionType
  //   ? actionData.filter((item) => item.actionType === actionType)
  //   : actionData;

  // // Filter by search term if provided
  // if (search) {
  //   const searchLower = search.toLowerCase();
  //   filteredData = filteredData.filter(
  //     (item) =>
  //       item.userName.toLowerCase().includes(searchLower) ||
  //       item.action.toLowerCase().includes(searchLower)
  //   );
  // }
  // const actionData = await prisma.userActionRecord.findMany({
  //   where: {
  //     AND: [
  //       actionType && actionType !== 'all'
  //         ? { actionType: actionType }
  //         : {},

  //       search
  //         ? {
  //             OR: [
  //               { userName: { contains: search, mode: 'insensitive' } },
  //               { action: { contains: search, mode: 'insensitive' } },
  //             ],
  //           }
  //         : {},
  //     ],
  //   },
  //   orderBy: {
  //     createdAt: 'desc',
  //   },
  //   skip: (page - 1) * limit,
  //   take: limit,
  // });

  // // Calculate pagination
  // const total = filteredData.length;
  // const totalPages = Math.ceil(total / limit);
  // const offset = (page - 1) * limit;
  // const paginatedData = filteredData.slice(offset, offset + limit);

  const whereClause = {
    AND: [
      actionType && actionType !== 'all' ? { actionType } : {},
      search
        ? {
            OR: [
              { userName: { contains: search } },
              { action: { contains: search } },
            ],
          }
        : {},
    ],
  };

  const [data, total] = await Promise.all([
    prisma.userActionRecord.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.userActionRecord.count({ where: whereClause }),
  ]);

  const totalPages = Math.ceil(total / limit);

  return {
    data,
    pagination: {
      total,
      totalPages,
      currentPage: page,
      limit,
    },
  };

  // return {
  //   data: paginatedData,
  //   pagination: {
  //     total,
  //     totalPages,
  //     currentPage: page,
  //     limit,
  //   },
  // };
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const page = Number.parseInt(searchParams.get('page') || '1');
  const limit = Number.parseInt(searchParams.get('limit') || '10');
  const search = searchParams.get('search') || '';
  const actionType = searchParams.get('actionType') || '';

  const result = await getUserActions(page, limit, search, actionType);

  return NextResponse.json(result);
}
