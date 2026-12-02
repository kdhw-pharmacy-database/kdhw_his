import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';
import { parseISO, startOfDay, endOfDay, max } from 'date-fns';
import { getCookie } from '@/lib/serverUtils';
import { boolean } from 'zod';
import { equal } from 'assert';

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const search = url.searchParams.get('search');
  //console.log(search);
  const from = url.searchParams.get('from');
  const to = url.searchParams.get('to');
  const townships = url.searchParams.get('townships')
    ? url.searchParams.get('townships')!.split(',').filter(Boolean)
    : [];
  try {
    const where: any = {
      AND: [
        search ? { cfrmRegCode: { contains: search } } : undefined,
        // from && to
        //   ? {
        //       cfrmFbDate: {
        //         gte: startOfDay(parseISO(from)),
        //         lte: endOfDay(parseISO(to)),
        //       },
        //     }
        //   : undefined,
        // { cfrmFbStatus: { not: 3 } }, // Filter where anStatus is NOT equal to 3
        //
        //
        // townships?.length ? { anTsp: { in: townships } } : undefined, // Filter by townships
        // clinics?.length ? { anClnId: { in: clinics } } : undefined, // Filter by clinics
      ].filter(Boolean),
    };
    //console.log(where);
    // Use it in your query
    const data = await prisma.cfrm.findMany({
      include: {
        organization: true,
        village: { include: { township: { include: { division: true } } } },
        project: true,
      },
      where: where,
    });

    if (!data) return NextResponse.json([]);

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error to find.', error);
    return NextResponse.json([]);
  }
}
