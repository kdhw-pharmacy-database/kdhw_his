import prisma from '@/prisma/client';
import { CreateMedopdCard } from '../_components/create-medopd-page';
import { getCookie } from '@/lib/serverUtils';
import NotAuthorized from '@/components/not-authorized';

export default async function MedopdCreatePage() {
  // for secoundry level
  // Project access check removed (was: cookie-based projectId === P-990)
  const gmDiagnosisOptions: any[] = await prisma.diagnosis.findMany({
    where: { dxCpi: 1 },
    //TO SHOW ALL DIAGNOSIS
  });

  // const imciDiagnosisOptions: any[] = await prisma.diagnosis.findMany({
  //   where: { dxIcd11: { startsWith: 'imci' }, dxCpi: 1 },
  // });

  const transformMedopdDiagnosis: any[] = gmDiagnosisOptions.map(
    (diagnosis) => ({
      label: `${diagnosis.diagnosis} {~${diagnosis.dxCode}~}`,
      value: diagnosis.dxCode,
    })
  );

  // const transformImciDiagnosis: any[] = imciDiagnosisOptions.map(
  //   (diagnosis) => ({
  //     label: `${diagnosis.diagnosis} {~${diagnosis.dxCode}~}`,
  //     value: diagnosis.dxCode,
  //   })
  // );

  return (
    <>
      <CreateMedopdCard
        gmDx={transformMedopdDiagnosis}
        imciDx={[]}
      ></CreateMedopdCard>
    </>
  );
}
