'use memo';
import { getCookie } from '@/lib/serverUtils';
import { SimpleGmExportPage } from '../_components/simple-gms-export';
import * as React from 'react';
import prisma from '@/prisma/client';

export default async function GmExportPage() {
  const projectId = (await getCookie('projectId')) + '';
  const data = await prisma.gm.findMany({
    where: {
      gmProject: projectId,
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
  if (!formattedTownships.length || !formattedClinics.length) {
    throw new Error(
      'Data not populated correctly: ' +
        JSON.stringify({ formattedTownships, formattedClinics })
    );
  }
  return (
    <SimpleGmExportPage
      townships={formattedTownships}
      clinics={formattedClinics}
    />
  );
}
