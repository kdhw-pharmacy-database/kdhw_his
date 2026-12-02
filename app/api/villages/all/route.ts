import prisma from '@/prisma/client';
import { Prisma } from '@prisma/client';
import { NextRequest, NextResponse } from 'next/server';

interface LabelValue {
  label: string;
  value: number;
  // townshipCode: string;
}

export const dynamic = 'force-dynamic';
export async function GET(request: NextRequest) {
  try {
    const url = new URL(request.url);
    const page = Math.max(1, parseInt(url.searchParams.get('page') ?? '1', 10));
    const pageSize = Math.max(
      1,
      parseInt(url.searchParams.get('pageSize') ?? '10', 10)
    );
    const offset = (page - 1) * pageSize;

    const search = url.searchParams.get('search') ?? '';

    let whereCondition: Prisma.VillageWhereInput = {};

    if (search) {
      whereCondition = {
        villageName: {
          contains: search,
        },
      };
    }

    const [data, total] = await Promise.all([
      prisma.village.findMany({
        where: whereCondition,
        skip: offset,
        take: pageSize,
        select: {
          id: true,
          villageName: true,
          villageCode: true,
        },
      }),
      prisma.village.count({
        where: whereCondition,
      }),
    ]);

    return NextResponse.json({
      data,
      meta: {
        total,
        page,
        pageSize,
        totalPages: Math.ceil(total / pageSize),
      },
    });
  } catch (error) {
    console.error('Error fetching villages:', error);
    return NextResponse.json({ error: String(error) });
  }
}
