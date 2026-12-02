import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';

interface LabelValue {
  label: string;
  value: number;
}

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  // const lang = url.searchParams.get('lang') ?? '';

  const townships: any[] = await prisma.eHOTownship.findMany();

  const transformTownship: LabelValue[] = townships.map((township) => ({
    label: township.townshipName,
    value: township.townshipId,
  }));

  return NextResponse.json(transformTownship);
}
