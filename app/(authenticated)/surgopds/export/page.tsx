'use memo';
import { getCookie } from '@/lib/serverUtils';
import { SimpleSurgopdExportPage } from '../_components/simple-surgopds-export';
import * as React from 'react';
import prisma from '@/prisma/client';

export default async function GmExportPage() {
  // const search = searchGmParamsSchema.parse(searchParams);
  // const ancsPromise = getGms(search);
  const donorId = (await getCookie('donorId')) + '';
  const projectId = (await getCookie('projectId')) + '';
  const data = await prisma.medOpd.findMany({
    where: {
      gmProject: projectId,
      gmDonor: donorId,
    },
    select: {
      gmTsp: true,
      township: {
        select: {
          tspName: true,
        },
      },
      gmClnId: true,
      clinic: {
        select: {
          clnName: true,
        },
      },
    },
  });

  // Deduplicate and format townships
  const formattedTownships = Array.from(
    new Map(
      data
        .filter((item) => item.gmTsp) // Filter items with valid `anTsp`
        .map((item) => [
          item.gmTsp,
          {
            label: item.township?.tspName || 'Unknown',
            value: item.gmTsp,
            // icon: ,
          },
        ])
    ).values()
  );

  // Deduplicate and format clinics
  const formattedClinics = Array.from(
    new Map(
      data
        .filter((item) => item.gmClnId) // Filter items with valid `anClnId`
        .map((item) => [
          item.gmClnId,
          {
            label: item.clinic?.clnName || 'Unknown',
            value: item.gmClnId,
            // icon: ,
          },
        ])
    ).values()
  );
  return (
    <SimpleSurgopdExportPage
      townships={formattedTownships}
      clinics={formattedClinics}
    />
  );
}
