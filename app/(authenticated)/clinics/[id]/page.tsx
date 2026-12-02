import prisma from '@/prisma/client';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import ClinicDetailPage from '../_components/clinic-detail-page';

export default async function ClinicPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const clinicData = await prisma.clinic.findFirst({
    where: {
      id: +id,
    },
  });
  if (!clinicData) return redirect('/clinics');
  return (
    <>
      <Suspense fallback={<p>Loading feed...</p>}>
        <ClinicDetailPage clinic={clinicData} />
      </Suspense>
    </>
  );
}
