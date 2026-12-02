import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';

interface LabelValue {
  label: string;
  value: number;
}

export async function GET(request: NextRequest) {
  const donors: any[] = await prisma.donor.findMany();
  // return NextResponse.json(donors);
  const transformDonors: LabelValue[] = donors.map((donor) => ({
    label: donor.donorName,
    value: donor.donorId,
  }));

  return NextResponse.json(transformDonors);
}
