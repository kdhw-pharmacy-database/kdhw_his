'use memo';

import * as React from 'react';
import type { SearchParams } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTableSkeleton } from '@/components/data-table/data-table-skeleton';
import { DateRangePicker } from '@/components/date-range-picker';
import { Shell } from '@/components/shell';
import { searchPncParamsSchema } from './_lib/validations';
import { getPncs } from './_lib/queries';
import { PncsTableProvider } from './_components/pncs-table-provider';
import { PncsTable } from './_components/pncs-table';
import { getCookie } from '@/lib/serverUtils';
import prisma from '@/prisma/client';
import FilterTownshipClinic from '@/components/filter-township-clinic';
import KeyboardDateRangePicker from '@/components/date-range-picker-type';

export interface IndexPageProps {
  searchParams: SearchParams;
}

export default async function IndexPncPage({ searchParams }: IndexPageProps) {
  const search = searchPncParamsSchema.parse(searchParams);

  const pncsPromise = getPncs(search);

  const projectId = (await getCookie('projectId')) + '';
  const donorId = (await getCookie('donorId')) + '';

  const data = await prisma.pnc.findMany({
    where: {
      pnProject: projectId,
      pnDonor: donorId,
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

  return (
    <Shell className="gap-2">
      {/**
       * The `PncsTableProvider` is use to enable some feature flags for the `PncsTable` component.
       * Feel free to remove this, as it's not required for the `PncsTable` component to work.
       */}
      <PncsTableProvider>
        {/**
         * The `DateRangePicker` component is used to render the date range picker UI.
         * It is used to filter the pncs based on the selected date range it was created at.
         * The business logic for filtering the pncs based on the selected date range is handled inside the component.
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
          <PncsTable pncsPromise={pncsPromise} />
        </React.Suspense>
      </PncsTableProvider>
    </Shell>
  );
}
