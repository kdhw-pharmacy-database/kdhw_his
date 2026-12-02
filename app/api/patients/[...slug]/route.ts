import { getSexValue, regStatus } from '@/lib/constants';
import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest, props: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await props.params;
  const regId = slug[0];

  if (regId === 'search') {
    const search = slug[1] ?? '';
    if (search) {
      try {
        // Use it in your query
        const patient = await prisma.patient.findMany({
          include: {
            village: true,
            organization: true,
          },
          where: {
            AND: [
              {
                OR: [
                  { regId: { contains: search } },
                  { regName: { contains: search } },
                ],
              },
              { regStatus: { not: 3 } },
            ],
          },
          orderBy: {
            regId: 'asc',
          },
        });

        if (!patient) return NextResponse.json([]);

        return NextResponse.json(patient);
      } catch (error) {
        console.error('Error to find paitent.', error);
        return NextResponse.json({ error: 'Failed to find patient' });
      }
    } else {
      return NextResponse.json('try put some name or id');
    }
    // return NextResponse.json({ message: 'Search something' });
  }

  let sex = 'Female';
  let filter: any = { regId: regId, regSex: getSexValue(sex) };
  if (slug.length > 1) {
    if (slug[1] === 'all') delete filter.regSex;
  }

  try {
    // Use it in your query
    const patient = await prisma.patient.findFirst({
      where: filter,
    });

    if (!patient)
      return NextResponse.json({
        error: 'No records found for the specified female patient.',
      });
    // }

    return NextResponse.json({ success: true, patient });
    // return NextResponse.json({ id: id, sex: sex });
  } catch (error) {
    console.error('Error to find paitent.', error);
    return NextResponse.json({ error: 'Failed to find patient' });
  }
}
