import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';

interface LabelValue {
  label: string;
  value: number;
}

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const lang = url.searchParams.get('lang') ?? '';

  const divisions: any[] = await prisma.division.findMany();

  const transformDivision: LabelValue[] = divisions.map((division) => ({
    label: lang == 'mm' ? division.divNameMM : division.divName,
    value: division.divId,
  }));

  return NextResponse.json(transformDivision);
}
