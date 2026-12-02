import prisma from '@/prisma/client';
import { CreateMedopdCard } from '../../_components/create-medopd-page';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { getCookie } from '@/lib/serverUtils';
import NotAuthorized from '@/components/not-authorized';

export default async function GmEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  // for secoundry level
  // Project access check removed (was: cookie-based projectId === P-990)
  let editData: any = {};
  try {
    editData = await prisma.medOpd.findFirst({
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
    if (!editData) return redirect('/medopds');
    // select * from tbl_lab LIMIT 1;
    // WHERE LABREGID = '' AND LABPROVIDEDDATE ='' AND SOURCE 'gm';
    const labData = await prisma.lab.findFirst({
      where: {
        id: editData?.id,
        labSsource: 'medopd',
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
    return redirect('/medopds');
  }

  const gmDiagnosisOptions: any[] = await prisma.diagnosis.findMany({
    // where: { dxIcd11: { startsWith: 'gm' }, dxCpi: 1 },
    where: { dxCpi: 1 },
    // TO SHOW ALL DIAGNOSIS
  });

  // const imciDiagnosisOptions: any[] = await prisma.diagnosis.findMany({
  //   where: { dxIcd11: { startsWith: 'imci' }, dxCpi: 1 },
  // });

  const transformGmDiagnosis: any[] = gmDiagnosisOptions.map((diagnosis) => ({
    label: `${diagnosis.diagnosis} {~${diagnosis.dxCode}~}`,
    value: diagnosis.dxCode,
  }));

  // const transformImciDiagnosis: any[] = imciDiagnosisOptions.map(
  //   (diagnosis) => ({
  //     label: `${diagnosis.diagnosis} {~${diagnosis.dxCode}~}`,
  //     value: diagnosis.dxCode,
  //   })
  // );

  return (
    <>
      <Suspense fallback={<p>Loading feed...</p>}>
        <CreateMedopdCard
          isEdit={true}
          editData={editData}
          gmDx={transformGmDiagnosis}
          imciDx={[]}
        ></CreateMedopdCard>
      </Suspense>
    </>
  );
}
