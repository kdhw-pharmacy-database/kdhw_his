import prisma from '@/prisma/client';
import { CreatePncCard } from '../../_components/create-pnc-page';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';

export default async function PncEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let editData: any = {};
  try {
    editData = await prisma.pnc.findFirst({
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
    if (!editData) return redirect('/pncs');
    // select * from tbl_lab LIMIT 1;
    // WHERE LABREGID = '' AND LABPROVIDEDDATE ='' AND SOURCE 'pnc';
    const labData = await prisma.lab.findFirst({
      where: {
        id: editData?.id,
        labSsource: 'pn',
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
    return redirect('/pncs');
  }

  return (
    <>
      <Suspense fallback={<p>Loading feed...</p>}>
        <CreatePncCard isEdit={true} editData={editData}></CreatePncCard>
      </Suspense>
    </>
  );
}
