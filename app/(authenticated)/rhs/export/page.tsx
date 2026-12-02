'use memo';
import { getCookie } from '@/lib/serverUtils';
import { SimpleRhExportPage } from '../_components/simple-rhs-export';
import * as React from 'react';
import prisma from '@/prisma/client';

export default async function DeliExportPage() {
  // const search = searchDeliParamsSchema.parse(searchParams);
  // const ancsPromise = getDelis(search);
  const projectId = (await getCookie('projectId')) + '';
  const data = await prisma.rh.findMany({
    where: {
      rhProject: projectId,
      // rhDonor: donorId,
    },
    select: {
      rhTsp: true,
      township: {
        select: {
          tspName: true,
        },
      },
      rhClnId: true,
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
        .filter((item) => item.rhTsp) // Filter items with valid `anTsp`
        .map((item) => [
          item.rhTsp,
          {
            label: item.township?.tspName || 'Unknown',
            value: item.rhTsp,
            // icon: ,
          },
        ])
    ).values()
  );

  // Deduplicate and format clinics
  const formattedClinics = Array.from(
    new Map(
      data
        .filter((item) => item.rhClnId) // Filter items with valid `anClnId`
        .map((item) => [
          item.rhClnId,
          {
            label: item.clinic?.clnName || 'Unknown',
            value: item.rhClnId,
            // icon: ,
          },
        ])
    ).values()
  );
  return (
    <SimpleRhExportPage
      townships={formattedTownships}
      clinics={formattedClinics}
    />
  );
}
