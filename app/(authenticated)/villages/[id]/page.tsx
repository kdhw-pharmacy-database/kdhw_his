import prisma from '@/prisma/client';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import VillageDetailPage from '../_components/village-detail-page';

export default async function VillagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const villageData = await prisma.village.findFirst({
    where: {
      id: +id,
    },
  });
  if (!villageData) return redirect('/villages');
  return (
    <>
      <Suspense fallback={<p>Loading feed...</p>}>
        <VillageDetailPage village={villageData} />
      </Suspense>
    </>
  );
}
