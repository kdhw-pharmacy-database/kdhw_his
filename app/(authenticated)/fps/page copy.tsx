'use memo';

import * as React from 'react';
import type { SearchParams } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTableSkeleton } from '@/components/data-table/data-table-skeleton';
import { DateRangePicker } from '@/components/date-range-picker';
import { Shell } from '@/components/shell';
import { searchFpParamsSchema } from './_lib/validations';
import { getFps } from './_lib/queries';
import { FpsTableProvider } from './_components/fps-table-provider';
import { FpsTable } from './_components/fps-table';
import { getCookie } from '@/lib/serverUtils';
import prisma from '@/prisma/client';
import FilterTownshipClinic from '@/components/filter-township-clinic';
import KeyboardDateRangePicker from '@/components/date-range-picker-type';

export interface IndexPageProps {
  searchParams: SearchParams;
}

export default async function IndexFpPage({ searchParams }: IndexPageProps) {
  const search = searchFpParamsSchema.parse(searchParams);

  const fpsPromise = getFps(search);
  const projectId = (await getCookie('projectId')) + '';
  const donorId = (await getCookie('donorId')) + '';

  const data = await prisma.fp.findMany({
    where: {
      fpProject: projectId,
      fpDonor: donorId,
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

  // Deduplicate fpd format townships
  const formattedTownships = Array.from(
    new Map(
      data
        .filter((item) => item.fpTsp) // Filter items with valid `fpTsp`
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

  // Deduplicate fpd format clinics
  const formattedClinics = Array.from(
    new Map(
      data
        .filter((item) => item.fpClnId) // Filter items with valid `fpClnId`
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
  return (
    <Shell className="gap-2">
      {/**
       * The `FpsTableProvider` is use to enable some feature flags for the `FpsTable` component.
       * Feel free to remove this, as it's not required for the `FpsTable` component to work.
       */}
      <FpsTableProvider>
        {/**
         * The `DateRangePicker` component is used to render the date range picker UI.
         * It is used to filter the fps based on the selected date range it was created at.
         * The business logic for filtering the fps based on the selected date range is handled inside the component.
         */}
        <React.Suspense fallback={<Skeleton className="h-7 w-52" />}>
          <div className="flex justify-between">
            <FilterTownshipClinic
              townships={formattedTownships}
              clinics={formattedClinics}
            ></FilterTownshipClinic>
            <KeyboardDateRangePicker></KeyboardDateRangePicker>
            {/* <DateRangePicker
              triggerSize="sm"
              triggerClassName="ml-auto w-56 sm:w-60"
              align="end"
            /> */}
          </div>
        </React.Suspense>
        <React.Suspense
          fallback={
            <DataTableSkeleton
              columnCount={5}
              searchableColumnCount={1}
              filterableColumnCount={2}
              cellWidths={['20rem', '10rem', '12rem', '12rem', '8rem']}
              shrinkZero
            />
          }
        >
          {/**
           * Passing promises and consuming them using React.use for triggering the suspense fallback.
           * @see https://react.dev/reference/react/use
           */}
          <FpsTable fpsPromise={fpsPromise} />
        </React.Suspense>
      </FpsTableProvider>
    </Shell>
  );
}
