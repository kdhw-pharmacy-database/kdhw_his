import { getCookie } from '@/lib/serverUtils';
import { SimpleAncExportPage } from '../_components/simple-ancs-export';
import prisma from '@/prisma/client';

export default async function AncExportPage() {
  const projectId = (await getCookie('projectId')) + '';
  const data = await prisma.anc.findMany({
    where: {
      anProject: projectId,
    },
    select: {
      anTsp: true,
      township: {
        select: {
          tspName: true,
        },
      },
      anClnId: true,
      clinic: {
        select: {
          clnName: true,
        },
      },
    },
  });

  const formattedTownships = Array.from(
    new Map(
      data
        .filter((item) => item.anTsp)
        .map((item) => [
          item.anTsp,
          {
            label: item.township?.tspName || 'Unknown',
            value: item.anTsp || '',
          },
        ])
    ).values()
  );

  const formattedClinics = Array.from(
    new Map(
      data
        .filter((item) => item.anClnId)
        .map((item) => [
          item.anClnId,
          {
            label: item.clinic?.clnName || 'Unknown',
            value: item.anClnId || '',
          },
        ])
    ).values()
  );

  if (!formattedTownships.length || !formattedClinics.length) {
    throw new Error(
      'Data not populated correctly: ' +
        JSON.stringify({ formattedTownships, formattedClinics })
    );
  }

  return (
    <SimpleAncExportPage
      townships={formattedTownships}
      clinics={formattedClinics}
    />
  );
}
