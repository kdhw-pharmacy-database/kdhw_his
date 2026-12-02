import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';

interface LabelValue {
  label: string;
  value: number;
}

export async function GET(request: NextRequest) {
  const organizations: any[] = await prisma.org.findMany();
  // return NextResponse.json(organizations);
  const transformDivision: LabelValue[] = organizations.map((organization) => ({
    label: organization.orgShortName,
    value: organization.orgId,
  }));

  return NextResponse.json(transformDivision);
}
