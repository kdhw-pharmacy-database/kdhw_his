'use memo';

import * as React from 'react';
import type { SearchParams } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTableSkeleton } from '@/components/data-table/data-table-skeleton';
import { DateRangePicker } from '@/components/date-range-picker';
import { Shell } from '@/components/shell';
import { searchVillageOrgProjParamsSchema } from './_lib/validations';
import { getVillageOrgProjs } from './_lib/queries';
import { VillageOrgProjsTableProvider } from './_components/villageOrgProjs-table-provider';
import { VillageOrgProjsTable } from './_components/villageOrgProjs-table';
// import { VillageOrgProjsTableProvider } from './_components/villageorgprojs-table-provider';
// import { VillageOrgProjsTable } from './_components/villageorgprojs-table';

export interface IndexPageProps {
  searchParams: Promise<SearchParams>;
}

export default async function IndexVillageOrgProjsPage({
  searchParams,
}: IndexPageProps) {
  const search = searchVillageOrgProjParamsSchema.parse(await searchParams);

  const villageorgprojsPromise = getVillageOrgProjs(search);

  return (
    <Shell className="gap-2">
      {/**
       * The `VillageOrgProjsTableProvider` is use to enable some feature flags for the `VillageOrgProjsTable` component.
       * Feel free to remove this, as it's not required for the `VillageOrgProjsTable` component to work.
       */}
      <VillageOrgProjsTableProvider>
        {/**
         * The `DateRangePicker` component is used to render the date range picker UI.
         * It is used to filter the villageorgprojs based on the selected date range it was created at.
         * The business logic for filtering the villageorgprojs based on the selected date range is handled inside the component.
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
          <VillageOrgProjsTable
            villageOrgProjsPromise={villageorgprojsPromise}
          />
        </React.Suspense>
      </VillageOrgProjsTableProvider>
    </Shell>
  );
}
