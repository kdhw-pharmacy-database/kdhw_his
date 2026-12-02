'use memo';

import * as React from 'react';
import type { SearchParams } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTableSkeleton } from '@/components/data-table/data-table-skeleton';
import { DateRangePicker } from '@/components/date-range-picker';
import { Shell } from '@/components/shell';
import { searchRhParamsSchema } from './_lib/validations';
import { getRhs } from './_lib/queries';
import { RhsTableProvider } from './_components/rhs-table-provider';
import { RhsTable } from './_components/rhs-table';
import { getCookie } from '@/lib/serverUtils';
import prisma from '@/prisma/client';
import FilterTownshipClinic from '@/components/filter-township-clinic';
import KeyboardDateRangePicker from '@/components/date-range-picker-type';

export interface IndexPageProps {
  searchParams: SearchParams;
}

export default async function IndexRhPage({ searchParams }: IndexPageProps) {
  const search = searchRhParamsSchema.parse(searchParams);

  const rhsPromise = getRhs(search);

  const projectId = (await getCookie('projectId')) + '';
  const donorId = (await getCookie('donorId')) + '';

  const data = await prisma.rh.findMany({
    where: {
      rhProject: projectId,
      rhDonor: donorId,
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

  // Deduplicate rhd format townships
  const formattedTownships = Array.from(
    new Map(
      data
        .filter((item) => item.rhTsp) // Filter items with valid `rhTsp`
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

  // Deduplicate rhd format clinics
  const formattedClinics = Array.from(
    new Map(
      data
        .filter((item) => item.rhClnId) // Filter items with valid `rhClnId`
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
    <Shell className="gap-2">
      {/**
       * The `RhsTableProvider` is use to enable some feature flags for the `RhsTable` component.
       * Feel free to remove this, as it's not required for the `RhsTable` component to work.
       */}
      <RhsTableProvider>
        {/**
         * The `DateRangePicker` component is used to render the date range picker UI.
         * It is used to filter the rhs based on the selected date range it was created at.
         * The business logic for filtering the rhs based on the selected date range is handled inside the component.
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
          <RhsTable rhsPromise={rhsPromise} />
        </React.Suspense>
      </RhsTableProvider>
    </Shell>
  );
}
