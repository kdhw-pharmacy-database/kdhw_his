import prisma from '@/prisma/client';
import { format, subYears } from 'date-fns';
import { NextRequest, NextResponse } from 'next/server';

const models: Record<string, { model: any; dateField: string }> = {
  anc: { model: prisma.anc, dateField: 'anProvidedDate' },
  pnc: { model: prisma.pnc, dateField: 'pnProvidedDate' },
  delivery: { model: prisma.delivery, dateField: 'deliProvidedDate' },

  //   fp: { model: prisma.fp, dateField: 'fpProvidedDate' },
  //   rp: { model: prisma.rh, dateField: 'rhProvidedDate' },
  //   gm: { model: prisma.gm, dateField: 'gmProvidedDate' },
  //   patient: { model: prisma.patient, dateField: 'regDate' },
};

async function getServiceCounts(groupBy: 'month' | 'year') {
  const periodKey = groupBy === 'month' ? 'yyyy-MM' : 'yyyy';

  // Define the correct type for the aggregated data
  const dataMap: Record<string, Record<string, number | string>> = {};

  await Promise.all(
    Object.entries(models).map(async ([service, { model, dateField }]) => {
      const records = await model.findMany({
        select: { [dateField]: true },
        where: {
          [dateField]: { gte: subYears(new Date(), 5) }, // Last 5 years
        },
      });

      records.forEach((record: any) => {
        const date = format(new Date(record[dateField]), periodKey);

        // Initialize entry if it doesn't exist
        if (!dataMap[date]) dataMap[date] = { [groupBy]: date };

        // Ensure TypeScript treats numeric counts correctly
        (dataMap[date][service] as number) =
          ((dataMap[date][service] as number) || 0) + 1;
      });
    })
  );

  return Object.values(dataMap).sort((a, b) =>
    (a[groupBy] as string).localeCompare(b[groupBy] as string)
  );
}

export async function GET(req: NextRequest) {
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
