import prisma from '@/prisma/client';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import PatientDetailPage from '../_components/patient-detail-page';
// import PatientDetailPage from '../_components/user-detail-page';

export default async function PatientPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const patientData = await prisma.patient.findFirst({
    where: {
      regId: '' + id,
    },
    include: {
      ancs: { include: { clinic: true, project: true, donor: true } },
      deliverys: { include: { clinic: true, project: true, donor: true } },
      pncs: { include: { clinic: true, project: true, donor: true } },
      fps: { include: { clinic: true, project: true, donor: true } },
      rhs: { include: { clinic: true, project: true, donor: true } },
      gms: {
        include: {
          clinic: true,
          project: true,
          donor: true,
          diagnosis1: true,
          diagnosis2: true,
          diagnosis3: true,
        },
      },
      medopds: {
        include: {
          clinic: true,
          project: true,
          donor: true,
          diagnosis1: true,
          diagnosis2: true,
          diagnosis3: true,
        },
      },
      surgopds: {
        include: {
          clinic: true,
          project: true,
          donor: true,
          diagnosis1: true,
          diagnosis2: true,
          diagnosis3: true,
        },
      },
      ipds: {
        include: {
          clinic: true,
          project: true,
          donor: true,
          diagnosis1: true,
          diagnosis2: true,
          diagnosis3: true,
        },
      },
      village: { include: { township: true } },
      organization: true,
    },
  });
  if (!patientData) return redirect('/patients');
  return (
    <>
      <Suspense fallback={<p>Loading feed...</p>}>
        {/* <h1>Patient Detail</h1> */}
        <PatientDetailPage patient={patientData} />
      </Suspense>
    </>
  );
}
