import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';

interface LabelValue {
  label: string;
  value: number;
}

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  // const lang = url.searchParams.get('lang') ?? '';

  const townships: any[] = await prisma.township.findMany({
    where: {
      OR: [
        { tspId: { contains: 'KRN' } },
        { tspId: { contains: 'MON' } },
        { tspId: { contains: 'BGO' } },
        { tspId: { contains: 'TNT' } },
      ],
    },
    select: {
      tspId: true,
      tspName: true,
    },
    orderBy: { tspName: 'asc' },
  });

  const transformTownship: LabelValue[] = townships.map((township) => ({
    label: township.tspName,
    value: township.tspId,
  }));

  return NextResponse.json(transformTownship);
}
