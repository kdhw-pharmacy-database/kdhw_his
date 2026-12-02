import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';
import { parseISO, startOfDay, endOfDay, max } from 'date-fns';
import { getCookie } from '@/lib/serverUtils';
import { boolean } from 'zod';
import { equal } from 'assert';

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const search = url.searchParams.get('search');
  const from = url.searchParams.get('from');
  const to = url.searchParams.get('to');
  const townships = url.searchParams.get('townships')
    ? url.searchParams.get('townships')!.split(',').filter(Boolean)
    : [];
  const clinics = url.searchParams.get('clinics')
    ? url.searchParams.get('clinics')!.split(',').filter(Boolean)
    : [];
  try {
    const where: any = {
      AND: [
        search ? { anRegId: { contains: search } } : undefined,
        from && to
          ? {
            anProvidedDate: {
              gte: startOfDay(parseISO(from)),
              lte: endOfDay(parseISO(to)),
            },
          }
          : undefined,
        { anStatus: { not: 3 } }, // Filter where anStatus is NOT equal to 3
        //
        //
        // townships?.length ? { anTsp: { in: townships } } : undefined, // Filter by townships
        // clinics?.length ? { anClnId: { in: clinics } } : undefined, // Filter by clinics
      ].filter(Boolean),
    };
    //console.log(where);
    // Use it in your query
    const data = await prisma.anc.findMany({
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
      where: where,
      orderBy: {
        anRegId: 'asc',
      },
    });

    if (!data) return NextResponse.json([]);

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error to find.', error);
    return NextResponse.json([]);
  }
}
