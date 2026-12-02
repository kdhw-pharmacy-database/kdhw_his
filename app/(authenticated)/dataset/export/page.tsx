import prisma from '@/prisma/client';
import { SimpleDataSetExportPage } from './simple-dataset-export';
import { getCookie } from '@/lib/serverUtils';

interface LabelValue {
  label: string;
  value: number;
}

export default async function exportDataset() {
  const projects: any[] = await prisma.project.findMany({
    where: {
      projectName: {
        in: ['SDC', 'SPP', 'REACH', 'OtherProject', 'Secondary Level', 'CHAIN'],
      },
    },
  });
  const townships: any[] = await prisma.township.findMany();
  const clinics: any[] = await prisma.clinic.findMany({
    where: {
      OR: [
        { clnId: { startsWith: 'KDHW' } },
        { clnId: { startsWith: 'TNTH' } },
        { clnId: { startsWith: 'B' } },
      ],
    },
  });
  const projectId = await getCookie('projectId');
  const transformProjects: LabelValue[] = projects.map((project) => ({
    label: project.projectName,
    value: project.projectId,
  }));

  const transformTownship: LabelValue[] = townships.map((township) => ({
    label: township.tspName,
    value: township.tspName,
  }));

  const transformClinics: LabelValue[] = clinics.map((clinic) => ({
    label: clinic.clnName,
    value: clinic.clnId,
  }));

  return (
    <div>
      <SimpleDataSetExportPage
        projects={transformProjects}
        townships={transformTownship}
        clinics={transformClinics}
        currentProjectId={projectId}
      />
    </div>
  );
}
