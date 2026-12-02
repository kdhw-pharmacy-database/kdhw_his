import { getCookie } from '@/lib/serverUtils';
import prisma from '@/prisma/client';
import { format, subYears } from 'date-fns';
import { NextRequest, NextResponse } from 'next/server';

// Define models configuration with proper typing
const models: Record<
  string,
  { model: any; dateField: string; projectField?: string }
> = {
  anc: {
    model: prisma.anc,
    dateField: 'anProvidedDate',
    projectField: 'anProject',
  },
  pnc: {
    model: prisma.pnc,
    dateField: 'pnProvidedDate',
    projectField: 'pnProject',
  },
  delivery: {
    model: prisma.delivery,
    dateField: 'deliProvidedDate',
    projectField: 'deliProject',
  },
  fp: {
    model: prisma.fp,
    dateField: 'fpProvidedDate',
    projectField: 'fpProject',
  },
  rh: {
    model: prisma.rh,
    dateField: 'rhProvidedDate',
    projectField: 'rhProject',
  },
  gm: {
    model: prisma.gm,
    dateField: 'gmProvidedDate',
    projectField: 'gmProject',
  },
  surgopd: {
    model: prisma.surgOpd,
    dateField: 'gmProvidedDate',
    projectField: 'gmProject',
  },
  medopd: {
    model: prisma.medOpd,
    dateField: 'gmProvidedDate',
    projectField: 'gmProject',
  },
  ipd: {
    model: prisma.ipd,
    dateField: 'ipdProvidedDate',
    projectField: 'ipdProject',
  },
  patient: {
    model: prisma.patient,
    dateField: 'regDate',
  },
};

// Define the shape of the aggregated data
interface AggregatedData {
  [key: string]: string | number; // month/year plus service counts
}

async function getServiceCounts(
  serviceTypes: string | string[],
  groupBy: 'month' | 'year'
): Promise<AggregatedData[]> {
  const projectId = await getCookie('projectId');
  // Normalize service types input
  const types = Array.isArray(serviceTypes)
    ? serviceTypes
    : serviceTypes.split(',').map((t) => t.trim().toLowerCase());

  // Validate requested service types
  const invalidTypes = types.filter((type) => !models[type]);
  if (invalidTypes.length > 0) {
    throw new Error(`Invalid service types: ${invalidTypes.join(', ')}`);
  }

  // Initialize data map for aggregation
  const dataMap: Record<string, Record<string, number | string>> = {};

  await Promise.all(
    types.map(async (serviceType) => {
      const { model, dateField, projectField } = models[serviceType];

      const records = await model.findMany({
        select: { [dateField]: true },
        where: {
          [dateField]: {
            gte: subYears(new Date(), 5), // Last 5 years
            // not: null, // Ensure date field is not null
          },
          ...(projectField && { [projectField]: projectId }), // Only add project filter if both exist
        },
      });

      records.forEach((record: { [key: string]: Date }) => {
        const date = new Date(record[dateField]);
        const keyValue =
          groupBy === 'month' ? format(date, 'yyyy-MM') : format(date, 'yyyy');

        if (!dataMap[keyValue]) {
          dataMap[keyValue] = { [groupBy]: keyValue };
        }

        dataMap[keyValue][serviceType] =
          ((dataMap[keyValue][serviceType] as number) || 0) + 1;
      });
    })
  );

  return Object.values(dataMap);
}

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const type = url.searchParams.get('type') ?? '';

  if (!type) {
    return NextResponse.json(
      { error: 'Service type parameter is required' },
      { status: 400 }
    );
  }

  try {
    const [monthly, yearly] = await Promise.all([
      getServiceCounts(type, 'month'),
      getServiceCounts(type, 'year'),
    ]);

    return NextResponse.json({ monthly, yearly }, { status: 200 });
  } catch (error) {
    console.error('Error fetching service data:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
