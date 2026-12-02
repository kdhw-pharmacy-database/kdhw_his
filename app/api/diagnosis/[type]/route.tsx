import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';

interface LabelValue {
  /** The text to display for the option. */
  label: string;
  /** The unique value associated with the option. */
  value: string;
  /** Optional icon component to display alongside the option. */
  icon?: React.ComponentType<{ className?: string }>;
}

export async function GET(request: NextRequest, { params }: any) {
  const { type } = await params;
  const q = type;
  //console.log(q);

  if (q === 'pandd') {
    const pneAndDiaData: any[] = await prisma.diagnosis.findMany({
      where: {
        diagnosis: { in: ['Diarrhoea', 'Pneumonia'] },
        dxCpi: 1,
      },
    });

    return NextResponse.json(pneAndDiaData);
  }

  const diagnosiss: any[] = await prisma.diagnosis.findMany({
    where: { dxIcd11: { startsWith: q } },
  });
  // return NextResponse.json(diagnosiss);
  const transformDiagnosis: any[] = diagnosiss.map((diagnosis) => ({
    label: diagnosis.diagnosis,
    value: diagnosis.dxCode,
  }));

  return NextResponse.json(transformDiagnosis);
}
