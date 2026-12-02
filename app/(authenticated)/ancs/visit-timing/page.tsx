import prisma from '@/prisma/client';
import { authSession } from '@/lib/serverUtils';
import NotAuthorized from '@/components/not-authorized';
import AncVisitTimingForm from './visit-timing-form';

export const dynamic = 'force-dynamic';

export default async function AncVisitTimingPage() {
  const session = await authSession();
  if (session.user.role !== 'admin' && session.user.role !== 'super-admin') {
    return <NotAuthorized />;
  }

  const projects = await prisma.project.findMany({
    select: { projectId: true, projectName: true },
    where: {
      projectName: {
        in: ['SDC', 'SPP', 'REACH', 'OtherProject', 'Secondary Level', 'CHAIN'],
      },
    },
    orderBy: { projectName: 'asc' },
  });

  return (
    <div className="container mx-auto flex min-h-[70vh] items-center justify-center py-8">
      <AncVisitTimingForm
        projects={projects.map((project) => ({
          id: project.projectId,
          name: project.projectName,
        }))}
      />
    </div>
  );
}
