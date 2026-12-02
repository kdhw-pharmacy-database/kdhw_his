'use memo';
import { getCookie } from '@/lib/serverUtils';
import { SimpleDeliExportPage } from '../_components/simple-delis-export';
import * as React from 'react';
import prisma from '@/prisma/client';

export default async function DeliExportPage() {
  const projectId = (await getCookie('projectId')) + '';
  const data = await prisma.delivery.findMany({
    where: {
      deliProject: projectId,
    },
    select: {
      deliTsp: true,
      township: {
        select: {
          tspName: true,
        },
      },
      deliClnId: true,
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
        .filter((item) => item.deliTsp) // Filter items with valid `anTsp`
        .map((item) => [
          item.deliTsp,
          {
            label: item.township?.tspName || 'Unknown',
            value: item.deliTsp,
            // icon: ,
          },
        ])
    ).values()
  );

  // Deduplicate and format clinics
  const formattedClinics = Array.from(
    new Map(
      data
        .filter((item) => item.deliClnId) // Filter items with valid `anClnId`
        .map((item) => [
          item.deliClnId,
          {
            label: item.clinic?.clnName || 'Unknown',
            value: item.deliClnId,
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
    <SimpleDeliExportPage
      townships={formattedTownships}
      clinics={formattedClinics}
    />
  );
}
