import prisma from '@/prisma/client';
import { CreateIpdCard } from '../../_components/create-ipd-page';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { getCookie } from '@/lib/serverUtils';
import NotAuthorized from '@/components/not-authorized';

export default async function GmEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  // Project access check removed (was: cookie-based projectId === P-990)
  let editData: any = {};
  try {
    editData = await prisma.ipd.findFirst({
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
    if (!editData) return redirect('/ipds');
    // select * from tbl_lab LIMIT 1;
    // WHERE LABREGID = '' AND LABPROVIDEDDATE ='' AND SOURCE 'ipd';
    const labData = await prisma.lab.findFirst({
      where: {
        labRegId: editData?.anRegId,
        id: editData?.id,
        labSsource: 'ipd',
      },
    });
    // Remove the `id` property after merging

    const { id: labId, ...labDataWithoutId } = labData ?? {}; // Use nullish coalescing to handle null

    editData = {
      ...editData,
      ...labDataWithoutId, // Spread only if labData exists
      labId: labId ?? null, // Safely assign labId, or use null if labData is null
    } as any;
  } catch (error) {
    return redirect('/ipds');
  }

  const ipdDiagnosisOptions: any[] = await prisma.diagnosis.findMany({
    where: { dxIcd11: { startsWith: 'ipd' }, dxCpi: 1 },
  });

  const imciDiagnosisOptions: any[] = await prisma.diagnosis.findMany({
    where: { dxIcd11: { startsWith: 'imci' }, dxCpi: 1 },
  });

  const transformGmDiagnosis: any[] = ipdDiagnosisOptions.map((diagnosis) => ({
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
        <CreateIpdCard
          isEdit={true}
          editData={editData}
          gmDx={transformGmDiagnosis}
          imciDx={transformImciDiagnosis}
        ></CreateIpdCard>
      </Suspense>
    </>
  );
}
