'use memo';
import { getCookie } from '@/lib/serverUtils';
import { SimplePncExportPage } from '../_components/simple-pncs-export';
import * as React from 'react';
import prisma from '@/prisma/client';

export default async function DeliExportPage() {
  const projectId = (await getCookie('projectId')) + '';
  const data = await prisma.pnc.findMany({
    where: {
      pnProject: projectId,
      // pnDonor: donorId,
    },
    select: {
      pnTsp: true,
      township: {
        select: {
          tspName: true,
        },
      },
      pnClnId: true,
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
        .filter((item) => item.pnTsp) // Filter items with valid `anTsp`
        .map((item) => [
          item.pnTsp,
          {
            label: item.township?.tspName || 'Unknown',
            value: item.pnTsp,
            // icon: ,
          },
        ])
    ).values()
  );

  // Deduplicate and format clinics
  const formattedClinics = Array.from(
    new Map(
      data
        .filter((item) => item.pnClnId) // Filter items with valid `anClnId`
        .map((item) => [
          item.pnClnId,
          {
            label: item.clinic?.clnName || 'Unknown',
            value: item.pnClnId,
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
    <SimplePncExportPage
      townships={formattedTownships}
      clinics={formattedClinics}
    />
  );
}
