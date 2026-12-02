import prisma from '@/prisma/client';
import { format, subYears } from 'date-fns';
import { NextRequest, NextResponse } from 'next/server';

const models: Record<string, { model: any; dateField: string }> = {
  anc: { model: prisma.anc, dateField: 'anProvidedDate' },
  pnc: { model: prisma.pnc, dateField: 'pnProvidedDate' },
  delivery: { model: prisma.delivery, dateField: 'deliProvidedDate' },
  fp: { model: prisma.fp, dateField: 'fpProvidedDate' },
  gm: { model: prisma.gm, dateField: 'gmProvidedDate' },
  patient: { model: prisma.patient, dateField: 'regDate' },
};

async function getServiceCounts(groupBy: 'month' | 'year') {
  const results = await Promise.all(
    Object.entries(models).map(async ([key, { model, dateField }]) => {
      const records = await model.findMany({
        select: { [dateField]: true },
        where: {
          [dateField]: {
            gte: subYears(new Date(), 5), // Fetch last 5 years of data
          },
        },
      });

      const aggregated = records.reduce(
        (acc: any, record: any) => {
          const date = new Date(record[dateField]);
          const keyValue =
            groupBy === 'month'
              ? format(date, 'yyyy-MM')
              : format(date, 'yyyy');

          acc[keyValue] = (acc[keyValue] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>
      );

      return Object.entries(aggregated).map(([period, count]) => ({
        [groupBy]: period,
        services: count,
        type: key,
      }));
    })
  );

  return results.flat();
}
export async function GET(req: NextRequest, { params }: any) {
  try {
    const [monthly, yearly] = await Promise.all([
      getServiceCounts('month'),
      getServiceCounts('year'),
    ]);

    return NextResponse.json({ monthly, yearly });
  } catch (error) {
    console.error('Error fetching service data:', error);
    return NextResponse.json({ error: 'Internal Server Error' });
  }
}
