import { KDHWORGCODE } from '@/lib/constants';
import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {

    const villages = await prisma.village.findMany({
      select: {
        villageName: true,
        villageCode: true,
      },
      where: {
        AND: [
          { villageName: { not: 'Other Village' } },
          {
            villageOrgProjs: {
              some: {
                orgCode: KDHWORGCODE,
                OR: [
                  { clnCode: { startsWith: 'KDHW' } },
                  { clnCode: { startsWith: 'TNTH' } },
                  { clnCode: { startsWith: 'B' } },
                  { clnCode: { startsWith: 'O' } },
                  { clnCode: null },
                ],
              },
            },
          },
        ],
      },
      orderBy: { villageName: 'asc' },
    });

    // Deduplicate by villageCode (joins can return the same village multiple times)
    const seen = new Set<string>();
    const unique = villages.filter(v => {
      if (!v.villageCode || seen.has(v.villageCode)) return false;
      seen.add(v.villageCode);
      return true;
    });

    return NextResponse.json(unique);
  } catch (error) {
    return NextResponse.json([]);
  }
}
