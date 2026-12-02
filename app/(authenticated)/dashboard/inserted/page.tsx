import { Suspense } from 'react';
import InsertedDashboard from './inserted-dashboard';
import { InsertedDashboardSkeleton } from './dashboard-skeleton';
import prisma from '@/prisma/client';

interface LabelValue {
  label: string;
  value: string;
}

export default async function InsertedDashboardPage() {
  const porjects: any[] = await prisma.project.findMany({
    where: {
      projectName: {
        in: ['SDC', 'SPP', 'REACH', 'OtherProject', 'Secondary Level', 'CHAIN'],
      },
    },
  });
  const transformProjects: LabelValue[] = [
    { label: 'Any', value: 'ANY' },
    ...porjects.map((project) => ({
      label: project.projectName,
      value: project.projectId,
    })),
  ];
  return (
    <div className="container mx-auto py-6">
      <h1 className="text-3xl font-bold mb-6">Data Insertion Monitoring</h1>
      <Suspense fallback={<InsertedDashboardSkeleton />}>
        <InsertedDashboard projects={transformProjects} />
      </Suspense>
    </div>
  );
}
