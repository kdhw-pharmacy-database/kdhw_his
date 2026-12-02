import prisma from '@/prisma/client';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import ClinicDetailPage from '../_components/donor-detail-page';

export default async function ClinicPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const donorData = await prisma.donor.findFirst({
    where: {
      donorId: id + '',
    },
  });
  if (!donorData) return redirect('/donors');
  return (
    <>
      <Suspense fallback={<p>Loading feed...</p>}>
        <ClinicDetailPage donor={donorData} />
      </Suspense>
    </>
  );
}
