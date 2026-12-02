'use memo';

import * as React from 'react';
import type { SearchParams } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTableSkeleton } from '@/components/data-table/data-table-skeleton';
import { DateRangePicker } from '@/components/date-range-picker';
import { Shell } from '@/components/shell';
import { searchVillageParamsSchema } from './_lib/validations';
import { getVillages } from './_lib/queries';
import { VillagesTableProvider } from './_components/villages-table-provider';
import { VillagesTable } from './_components/villages-table';

export interface IndexPageProps {
  searchParams: Promise<SearchParams>;
}

export default async function IndexVillagesPage({
  searchParams,
}: IndexPageProps) {
  const search = searchVillageParamsSchema.parse(await searchParams);

  const villagesPromise = getVillages(search);

  return (
    <Shell className="gap-2">
      {/**
       * The `VillagesTableProvider` is use to enable some feature flags for the `VillagesTable` component.
       * Feel free to remove this, as it's not required for the `VillagesTable` component to work.
       */}
      <VillagesTableProvider>
        {/**
         * The `DateRangePicker` component is used to render the date range picker UI.
         * It is used to filter the villages based on the selected date range it was created at.
         * The business logic for filtering the villages based on the selected date range is handled inside the component.
         */}
        {/* <React.Suspense fallback={<Skeleton className="h-7 w-52" />}>
          <DateRangePicker
            triggerSize="sm"
            triggerClassName="ml-auto w-56 sm:w-60"
            align="end"
          />
        </React.Suspense> */}
        <React.Suspense
          fallback={
            <DataTableSkeleton
              columnCount={6}
              searchableColumnCount={1}
              filterableColumnCount={2}
              cellWidths={['40rem', '10rem', '40rem', '12rem', '12rem', '8rem']}
              shrinkZero
            />
          }
        >
          {/**
           * Passing promises and consuming them using React.use for triggering the suspense fallback.
           * @see https://react.dev/reference/react/use
           */}
          <VillagesTable villagesPromise={villagesPromise} />
        </React.Suspense>
      </VillagesTableProvider>
    </Shell>
  );
}
