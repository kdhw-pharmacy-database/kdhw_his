'use memo';
import { getCookie } from '@/lib/serverUtils';
import { SimpleFpExportPage } from '../_components/simple-fps-export';
import * as React from 'react';
import prisma from '@/prisma/client';

export default async function DeliExportPage() {
  const projectId = (await getCookie('projectId')) + '';
  const data = await prisma.fp.findMany({
    where: {
      fpProject: projectId,
    },
    select: {
      fpTsp: true,
      township: {
        select: {
          tspName: true,
        },
      },
      fpClnId: true,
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
        .filter((item) => item.fpTsp) // Filter items with valid `anTsp`
        .map((item) => [
          item.fpTsp,
          {
            label: item.township?.tspName || 'Unknown',
            value: item.fpTsp,
            // icon: ,
          },
        ])
    ).values()
  );

  // Deduplicate and format clinics
  const formattedClinics = Array.from(
    new Map(
      data
        .filter((item) => item.fpClnId) // Filter items with valid `anClnId`
        .map((item) => [
          item.fpClnId,
          {
            label: item.clinic?.clnName || 'Unknown',
            value: item.fpClnId,
            // icon: ,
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
    <SimpleFpExportPage
      townships={formattedTownships}
      clinics={formattedClinics}
    />
  );
}
