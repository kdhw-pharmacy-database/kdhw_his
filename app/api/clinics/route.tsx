import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic'; //  Force dynamic rendering

interface LabelValue {
  label: string;
  value: number;
  townshipCode: string;
}

export async function GET(request: NextRequest) {
  const clinics: any[] = await prisma.clinic.findMany({
    where: {
      OR: [
        { clnId: { startsWith: 'KDHW' } },
        { clnId: { startsWith: 'TNTH' } },
        { clnId: { startsWith: 'B' } },
        { clnId: { startsWith: 'O' } },
      ],
    },
  });
  // return NextResponse.json(clinics);
  const transformClinics: LabelValue[] = clinics.map((clinic) => ({
    label: clinic.clnName,
    value: clinic.clnId,
    townshipCode: clinic?.clnTsp,
  }));

  return NextResponse.json(transformClinics);
}
