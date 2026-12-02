import prisma from '@/prisma/client';
import { authSession } from '@/lib/serverUtils';
import DuplicateScan from './duplicate-scan';

const projectNames = [
  'SDC',
  'SPP',
  'REACH',
  'OtherProject',
  'Secondary Level',
  'CHAIN',
];

export default async function DuplicatesPage() {
  const session = await authSession();
  const projects = await prisma.project.findMany({
    where: {
      projectName: { in: projectNames },
    },
    select: { projectId: true, projectName: true },
    orderBy: { projectName: 'asc' },
  });

  return (
    <DuplicateScan
      canHardDelete={session.user.role === 'super-admin'}
      projects={projects.map((project) => ({
        label: project.projectName,
        value: project.projectId,
      }))}
    />
  );
}
