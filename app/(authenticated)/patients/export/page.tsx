'use memo';
import { getCookie } from '@/lib/serverUtils';
import { SimplePatientExportPage } from '../_components/simple-patients-export';
import * as React from 'react';
import prisma from '@/prisma/client';

interface LabelValue {
  label: string;
  value: number;
}
export default async function AncExportPage() {
  // const search = searchAncParamsSchema.parse(searchParams);
  // const ancsPromise = getAncs(search);
  const porjects: any[] = await prisma.project.findMany({
    where: {
      projectName: {
        in: ['SDC', 'SPP', 'REACH', 'OtherProject', 'Secondary Level', 'CHAIN'],
      },
    },
  });
  // const donors: any[] = await prisma.donor.findMany();
  const transformProjects: LabelValue[] = porjects.map((project) => ({
    label: project.projectName,
    value: project.projectId,
  }));

  const clinics: any[] = await prisma.clinic.findMany({
    where: {
      OR: [
        { clnId: { startsWith: 'KDHW' } },
        { clnId: { startsWith: 'TNTH' } },
        { clnId: { startsWith: 'B' } },
      ],
    },
  });
  // return NextResponse.json(clinics);
  const transformClinics: LabelValue[] = clinics.map((clinic) => ({
    label: clinic.clnName,
    value: clinic.clnId,
  }));
  if (!transformProjects.length || !transformClinics.length) {
    throw new Error(
      'Data not populated correctly: ' +
        JSON.stringify({ transformProjects, transformClinics })
    );
  }

  return (
    <SimplePatientExportPage
      projects={transformProjects}
      clinics={transformClinics}
    />
  );
}
