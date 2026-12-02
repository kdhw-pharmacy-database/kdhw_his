'use memo';

import * as React from 'react';
import type { SearchParams } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTableSkeleton } from '@/components/data-table/data-table-skeleton';
import { DateRangePicker } from '@/components/date-range-picker';
import { Shell } from '@/components/shell';
import { searchDeliveryParamsSchema } from './_lib/validations';
import { getDeliverys } from './_lib/queries';
import { DeliverysTableProvider } from './_components/deliverys-table-provider';
import { DeliverysTable } from './_components/deliverys-table';
import FilterTownshipClinic from '@/components/filter-township-clinic';
import KeyboardDateRangePicker from '@/components/date-range-picker-type';
import { getCookie } from '@/lib/serverUtils';
import prisma from '@/prisma/client';

export interface IndexPageProps {
  searchParams: SearchParams;
}

export default async function IndexDeliPage({ searchParams }: IndexPageProps) {
  const search = searchDeliveryParamsSchema.parse(searchParams);

  const deliverysPromise = getDeliverys(search);
  const projectId = (await getCookie('projectId')) + '';
  const donorId = (await getCookie('donorId')) + '';

  const data = await prisma.delivery.findMany({
    where: {
      deliProject: projectId,
      deliDonor: donorId,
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
  return (
    <Shell className="gap-2">
      {/**
       * The `DeliverysTableProvider` is use to enable some feature flags for the `DeliverysTable` component.
       * Feel free to remove this, as it's not required for the `DeliverysTable` component to work.
       */}
      <DeliverysTableProvider>
        {/**
         * The `DateRangePicker` component is used to render the date range picker UI.
         * It is used to filter the deliverys based on the selected date range it was created at.
         * The business logic for filtering the deliverys based on the selected date range is handled inside the component.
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
          <DeliverysTable deliverysPromise={deliverysPromise} />
        </React.Suspense>
      </DeliverysTableProvider>
    </Shell>
  );
}
