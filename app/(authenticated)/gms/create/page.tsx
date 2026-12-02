import prisma from '@/prisma/client';
import { CreateGmCard } from '../_components/create-gm-page';

export default async function GmCreatePage() {
  const gmDiagnosisOptions: any[] = await prisma.diagnosis.findMany({
    where: { dxIcd11: { startsWith: 'gm' }, dxCpi: 1 },
  });

  const imciDiagnosisOptions: any[] = await prisma.diagnosis.findMany({
    where: { dxIcd11: { startsWith: 'imci' }, dxCpi: 1 },
  });

  const transformGmDiagnosis: any[] = gmDiagnosisOptions.map((diagnosis) => ({
    label: `${diagnosis.diagnosis} {~${diagnosis.dxCode}~}`,
    value: diagnosis.dxCode,
  }));

  const transformImciDiagnosis: any[] = imciDiagnosisOptions.map(
    (diagnosis) => ({
      label: `${diagnosis.diagnosis} {~${diagnosis.dxCode}~}`,
      value: diagnosis.dxCode,
    })
  );

  return (
    <>
      <CreateGmCard
        gmDx={transformGmDiagnosis}
        imciDx={transformImciDiagnosis}
      ></CreateGmCard>
    </>
  );
}
