'use memo';

import * as React from 'react';
import type { SearchParams } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTableSkeleton } from '@/components/data-table/data-table-skeleton';
import { DateRangePicker } from '@/components/date-range-picker';
import { Shell } from '@/components/shell';
import { searchAncParamsSchema } from './_lib/validations';
import { getAncs } from './_lib/queries';
import { AncsTableProvider } from './_components/ancs-table-provider';
import { AncsTable } from './_components/ancs-table';
import FilterTownshipClinic from '@/components/filter-township-clinic';
import prisma from '@/prisma/client';

import { getCookie } from '@/lib/serverUtils';
import { Dot } from 'lucide-react';
import KeyboardDateRangePicker from '@/components/date-range-picker-type';
export interface IndexPageProps {
  searchParams: SearchParams;
}

export default async function IndexPage({ searchParams }: IndexPageProps) {
  const search = searchAncParamsSchema.parse(searchParams);
  const ancsPromise = getAncs(search);
  const projectId = (await getCookie('projectId')) + '';
  const donorId = (await getCookie('donorId')) + '';

  const data = await prisma.anc.findMany({
    where: {
      anProject: projectId,
      anDonor: donorId,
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

  // Deduplicate and format townships
  const formattedTownships = Array.from(
    new Map(
      data
        .filter((item) => item.anTsp) // Filter items with valid `anTsp`
        .map((item) => [
          item.anTsp,
          {
            label: item.township?.tspName || 'Unknown',
            value: item.anTsp,
            // icon: ,
          },
        ])
    ).values()
  );

  // Deduplicate and format clinics
  const formattedClinics = Array.from(
    new Map(
      data
        .filter((item) => item.anClnId) // Filter items with valid `anClnId`
        .map((item) => [
          item.anClnId,
          {
            label: item.clinic?.clnName || 'Unknown',
            value: item.anClnId,
            // icon: ,
          },
        ])
    ).values()
  );

  return (
    <Shell className="gap-2">
      {/**
       * The `AncsTableProvider` is use to enable some feature flags for the `AncsTable` component.
       * Feel free to remove this, as it's not required for the `AncsTable` component to work.
       */}
      <AncsTableProvider>
        {/**
         * The `DateRangePicker` component is used to render the date range picker UI.
         * It is used to filter the ancs based on the selected date range it was created at.
         * The business logic for filtering the ancs based on the selected date range is handled inside the component.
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
          <AncsTable ancsPromise={ancsPromise} />
        </React.Suspense>
      </AncsTableProvider>
    </Shell>
  );
}
