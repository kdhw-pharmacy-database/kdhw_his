import prisma from '@/prisma/client';
import { CreateGmCard } from '../../_components/create-gm-page';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';

export default async function GmEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let editData: any = {};
  try {
    editData = await prisma.gm.findFirst({
      where: {
        id: +id,
      },
      include: {
        clinic: true,
        organization: true,
        patient: {
          include: {
            village: { include: { township: true } },
          },
        },
      },
    });
    ////console.log('editData', editData);
    if (!editData) return redirect('/gms');
    const labData = await prisma.lab.findFirst({
      where: {
        id: editData?.id,
        labSsource: 'gm',
      },
    });
    const { id: labId, ...labDataWithoutId } = labData ?? {}; // Use nullish coalescing to handle null
    editData = {
      ...editData,
      ...labDataWithoutId, // Spread only if labData exists
      labId: labId ?? null, // Safely assign labId, or use null if labData is null
    } as any;
  } catch (error) {
    return redirect('/gms');
  }

  const gmDiagnosisOptions: any[] = await prisma.diagnosis.findMany({
    where: { dxIcd11: { startsWith: 'gm' }, dxCpi: 1 },
  });

  const imciDiagnosisOptions: any[] = await prisma.diagnosis.findMany({
    where: { dxIcd11: { startsWith: 'imci' }, dxCpi: 1 },
  });

  const transformGmDiagnosis: any[] = gmDiagnosisOptions.map((diagnosis) => ({
    label: `${diagnosis.diagnosis} {~${diagnosis.dxCode}~}`,
    value: diagnosis.dxCode,
  }));

  const transformImciDiagnosis: any[] = imciDiagnosisOptions.map(
    (diagnosis) => ({
      label: `${diagnosis.diagnosis} {~${diagnosis.dxCode}~}`,
      value: diagnosis.dxCode,
    })
  );

  return (
    <>
      <Suspense fallback={<p>Loading feed...</p>}>
        <CreateGmCard
          isEdit={true}
          editData={editData}
          gmDx={transformGmDiagnosis}
          imciDx={transformImciDiagnosis}
        ></CreateGmCard>
      </Suspense>
    </>
  );
}
