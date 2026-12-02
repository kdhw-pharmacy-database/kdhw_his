import prisma from '@/prisma/client';
import { CreateFpCard } from '../../_components/create-fp-page';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';

export default async function FpEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let editData: any = {};
  try {
    editData = await prisma.fp.findFirst({
      where: {
        id: +id,
      },
      // include: {
      //   clinic: true,
      //   organization: true,
      //   patient: {
      //     include: {
      //       village: { include: { township: true } },
      //     },
      //   },
      // },
    });
    if (!editData) return redirect('/fps');
    // select * from tbl_lab LIMIT 1;
    // WHERE LABREGID = '' AND LABPROVIDEDDATE ='' AND SOURCE 'fp';
    const labData = await prisma.lab.findFirst({
      where: {
        id: editData?.id,
        labSsource: 'fp',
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
    return redirect('/fps');
  }

  return (
    <>
      <Suspense fallback={<p>Loading feed...</p>}>
        <CreateFpCard isEdit={true} editData={editData}></CreateFpCard>
      </Suspense>
    </>
  );
}
