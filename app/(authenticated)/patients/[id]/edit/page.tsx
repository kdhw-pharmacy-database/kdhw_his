import prisma from '@/prisma/client';
import { CreatePatientCard } from '../../_components/create-patient-page';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { authSession } from '@/lib/serverUtils';

export default async function PatientEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const editData = await prisma.patient.findFirst({
    where: {
      regId: id,
    },
    include: { organization: true }, //get patient organization
  });
  if (!editData) return redirect('/patients');

  //redirect if not KDHW data
  if (editData.organization?.orgShortName !== 'KDHW')
    return redirect('/patients');
  const authUser = await authSession();
  return (
    <>
      <Suspense fallback={<p>Loading feed...</p>}>
        <CreatePatientCard
          isEdit={true}
          editData={editData}
          userRole={authUser?.user.role}
        ></CreatePatientCard>
      </Suspense>
    </>
  );
}
