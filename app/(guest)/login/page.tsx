import { auth } from '@/auth';
import LoginMultiStepComponent from './multi-setp';
import prisma from '@/prisma/client';
import { redirect } from 'next/navigation';
import LoginForm from './form';

interface LabelValue {
  label: string;
  value: number;
}
export default async function LoginPage() {
  const session = await auth();
  if (session?.user) {
    redirect('/dashboard');
  }
  const porjects: any[] = await prisma.project.findMany({
    where: {
      projectName: {
        in: ['SDC', 'SPP', 'REACH', 'OtherProject', 'Secondary Level', 'CHAIN'],
      },
    },
  });
  const transformProjects: LabelValue[] = porjects.map((project) => ({
    label: project.projectName,
    value: project.projectId,
  }));
  return (
    <>
      {/* <LoginForm></LoginForm> */}
      {/* <SessionProvider> */}
      <LoginMultiStepComponent
        projects={transformProjects}
      ></LoginMultiStepComponent>
      {/* </SessionProvider> */}
    </>
  );
}
