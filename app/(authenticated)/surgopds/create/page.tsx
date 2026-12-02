import prisma from '@/prisma/client';
import { CreateSurgopdCard } from '../_components/create-surgopd-page';
import { getCookie } from '@/lib/serverUtils';
import NotAuthorized from '@/components/not-authorized';

export default async function SurgopdCreatePage() {
  // Project access check removed (was: cookie-based projectId === P-990)
  const gmDiagnosisOptions: any[] = await prisma.diagnosis.findMany({
    where: { dxIcd11: { startsWith: 'gm' }, dxCpi: 1 },
  });

  const imciDiagnosisOptions: any[] = await prisma.diagnosis.findMany({
    where: { dxIcd11: { startsWith: 'imci' }, dxCpi: 1 },
  });

  const transformSurgopdDiagnosis: any[] = gmDiagnosisOptions.map(
    (diagnosis) => ({
      label: `${diagnosis.diagnosis} {~${diagnosis.dxCode}~}`,
      value: diagnosis.dxCode,
    })
  );

  const transformImciDiagnosis: any[] = imciDiagnosisOptions.map(
    (diagnosis) => ({
      label: `${diagnosis.diagnosis} {~${diagnosis.dxCode}~}`,
      value: diagnosis.dxCode,
    })
  );

  return (
    <>
      <CreateSurgopdCard
        gmDx={transformSurgopdDiagnosis}
        imciDx={transformImciDiagnosis}
      ></CreateSurgopdCard>
    </>
  );
}
