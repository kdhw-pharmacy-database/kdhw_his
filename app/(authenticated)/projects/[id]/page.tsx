import prisma from '@/prisma/client';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import ClinicDetailPage from '../_components/project-detail-page';

export default async function ClinicPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const projectData = await prisma.project.findFirst({
    where: {
      projectId: id + '',
    },
  });
  if (!projectData) return redirect('/projects');
  return (
    <>
      <Suspense fallback={<p>Loading feed...</p>}>
        <ClinicDetailPage project={projectData} />
      </Suspense>
    </>
  );
}
