import prisma from '@/prisma/client';
import { CreateCfrmCard } from '../../_components/create-cfrm-page';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';

export default async function CfrmEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let editData: any = {};
  try {
    editData = await prisma.cfrm.findFirst({
      where: {
        id: +id,
      },
    });
    if (!editData) return redirect('/cfrms');
    // select * from tbl_lab LIMIT 1;
    // WHERE LABREGID = '' AND LABPROVIDEDDATE ='' AND SOURCE 'cfrm';
    const labData = await prisma.lab.findFirst({
      where: {
        labRegId: editData?.anRegId,
        id: editData?.id,
        labSsource: 'cfrm',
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
    return redirect('/cfrms');
  }

  return (
    <>
      <Suspense fallback={<p>Loading feed...</p>}>
        <CreateCfrmCard isEdit={true} editData={editData}></CreateCfrmCard>
      </Suspense>
    </>
  );
}
