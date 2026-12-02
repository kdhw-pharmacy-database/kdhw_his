import prisma from '@/prisma/client';
import { NextResponse } from 'next/server';
import { authSession } from '@/lib/serverUtils';
//use GET /api/export-sql?from=2025-01-01&to=2025-06-01&option=providedDate
// Define the table config
const modelMap: Record<
  string,
  {
    model: any;
    tableName: string;
    dateFields: { provided: string; inserted: string };
  }
> = {
  patient: {
    model: prisma.patient,
    tableName: 'TBL_REG',
    dateFields: { provided: 'regDate', inserted: 'regInsert' },
  },
  anc: {
    model: prisma.anc,
    tableName: 'TBL_ANC',
    dateFields: { provided: 'anProvidedDate', inserted: 'anInsert' },
  },
  pnc: {
    model: prisma.pnc,
    tableName: 'TBL_PNC',
    dateFields: { provided: 'pnProvidedDate', inserted: 'pnInsert' },
  },
  delivery: {
    model: prisma.delivery,
    tableName: 'TBL_DELIVERY',
    dateFields: { provided: 'deliProvidedDate', inserted: 'deliInsert' },
  },
  fp: {
    model: prisma.fp,
    tableName: 'TBL_FP',
    dateFields: { provided: 'fpProvidedDate', inserted: 'fpInsert' },
  },
  rh: {
    model: prisma.rh,
    tableName: 'TBL_RH',
    dateFields: { provided: 'rhProvidedDate', inserted: 'rhInsert' },
  },
  gm: {
    model: prisma.gm,
    tableName: 'TBL_GM',
    dateFields: { provided: 'gmProvidedDate', inserted: 'gmInsert' },
  },
  surgOpd: {
    model: prisma.surgOpd,
    tableName: 'TBL_SURGOPD',
    dateFields: { provided: 'gmProvidedDate', inserted: 'gmInsert' },
  },
  medOpd: {
    model: prisma.medOpd,
    tableName: 'TBL_MEDOPD',
    dateFields: { provided: 'gmProvidedDate', inserted: 'gmInsert' },
  },
  ipd: {
    model: prisma.ipd,
    tableName: 'TBL_IPD',
    dateFields: { provided: 'ipdProvidedDate', inserted: 'ipdInsert' },
  },
  lab: {
    model: prisma.lab,
    tableName: 'TBL_LAB',
    dateFields: { provided: 'labProvidedDate', inserted: 'labInsert' },
  },
} as const;

// Helper function to escape SQL values
function sqlEscape(value: any): string {
  if (value === null || value === undefined) return 'NULL';
  if (value instanceof Date) return `'${value.toISOString().split('T')[0]}'`;
  if (typeof value === 'string') return `'${value.replace(/'/g, "''")}'`;
  return value.toString();
}

// Convert rows into SQL INSERT statements
function buildInsertSQL(tableName: string, rows: any[]): string {
  return rows
    .map((row) => {
      const columns = Object.keys(row)
        .map((key) => `"${key}"`)
        .join(', ');
      const values = Object.values(row).map(sqlEscape).join(', ');
      return `INSERT INTO "${tableName}" (${columns}) VALUES (${values});`;
    })
    .join('\n');
}

export async function GET(req: Request) {
  const authUser = await authSession();
  if (
    authUser?.user.role !== 'admin' &&
    authUser?.user.role !== 'super-admin'
  ) {
    return NextResponse.json({ error: 'Not authorized' }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const from = searchParams.get('from');
  const to = searchParams.get('to');
  const option = searchParams.get('option'); // 'providedDate' or 'insertedDate'

  // Validation
  if (
    !from ||
    !to ||
    !option ||
    !['providedDate', 'insertedDate'].includes(option)
  ) {
    return NextResponse.json(
      { error: 'Missing or invalid parameters' },
      { status: 400 }
    );
  }

  const fromDate = new Date(from);
  const toDate = new Date(to);
  let sqlOutput = '';

  for (const key in modelMap) {
    const { model, tableName, dateFields } = modelMap[key];
    const dateField =
      option === 'providedDate' ? dateFields.provided : dateFields.inserted;

    try {
      const records = await model.findMany({
        where: {
          [dateField]: {
            gte: fromDate,
            lte: toDate,
          },
        },
      });

      if (records.length > 0) {
        sqlOutput += `-- ${tableName} (${records.length} records)\n`;
        sqlOutput += buildInsertSQL(tableName, records);
        sqlOutput += '\n\n';
      }
    } catch (error) {
      sqlOutput += `-- Error querying ${tableName}: ${(error as Error).message}\n\n`;
    }
  }

  return new Response(sqlOutput, {
    headers: {
      'Content-Type': 'text/sql',
      'Content-Disposition': `attachment; filename="export_${option}_${from}_${to}.sql"`,
    },
  });
}
