import prisma from '@/prisma/client';
import { CreateDeliveryCard } from '../../_components/create-delivery-page';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';

export default async function DeliveryEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let editData: any = {};
  try {
    editData = await prisma.delivery.findFirst({
      where: {
        id: +id,
      },
    });
    if (!editData) return redirect('/deliverys');
    // select * from tbl_lab LIMIT 1;
    // WHERE LABREGID = '' AND LABPROVIDEDDATE ='' AND SOURCE 'delivery';
    const labData = await prisma.lab.findFirst({
      where: {
        id: editData?.id,
        labSsource: 'deli',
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
    return redirect('/deliverys');
  }

  return (
    <>
      <Suspense fallback={<p>Loading feed...</p>}>
        <CreateDeliveryCard
          isEdit={true}
          editData={editData}
        ></CreateDeliveryCard>
      </Suspense>
    </>
  );
}
