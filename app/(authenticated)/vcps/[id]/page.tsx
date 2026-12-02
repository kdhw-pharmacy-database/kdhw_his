import prisma from '@/prisma/client';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import ClinicDetailPage from '../_components/villageOrgProj-detail-page';

export default async function ClinicPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const villageOrgProjData = await prisma.villageOrgProj.findFirst({
    where: {
      id: +id,
    },
  });
  if (!villageOrgProjData) return redirect('/villageOrgProjs');
  return (
    <>
      <Suspense fallback={<p>Loading feed...</p>}>
        <ClinicDetailPage villageOrgProj={villageOrgProjData} />
      </Suspense>
    </>
  );
}
