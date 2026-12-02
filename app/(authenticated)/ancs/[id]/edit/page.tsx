import prisma from '@/prisma/client';
import { CreateAncCard } from '../../_components/create-anc-page';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';

export default async function AncEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let editData: any = {};
  try {
    editData = await prisma.anc.findFirst({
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
    if (!editData) return redirect('/ancs');
    // select * from tbl_lab LIMIT 1;
    // WHERE LABREGID = '' AND LABPROVIDEDDATE ='' AND SOURCE 'anc';
    const labData = await prisma.lab.findFirst({
      where: {
        id: editData?.id,
        labSsource: 'an',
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
    return redirect('/ancs');
  }

  return (
    <>
      <Suspense fallback={<p>Loading feed...</p>}>
        <CreateAncCard isEdit={true} editData={editData}></CreateAncCard>
      </Suspense>
    </>
  );
}
