'use memo';

import * as React from 'react';
import type { SearchParams } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTableSkeleton } from '@/components/data-table/data-table-skeleton';
import { DateRangePicker } from '@/components/date-range-picker';
import { Shell } from '@/components/shell';
import { searchCfrmParamsSchema } from './_lib/validations';
import { getCfrms } from './_lib/queries';
import { CfrmsTableProvider } from './_components/cfrms-table-provider';
import { CfrmsTable } from './_components/cfrms-table';

export interface IndexPageProps {
  searchParams: SearchParams;
}

export default async function IndexCfrmPage({ searchParams }: IndexPageProps) {
  const search = searchCfrmParamsSchema.parse(searchParams);

  const cfrmsPromise = getCfrms(search);

  return (
    <Shell className="gap-2">
      {/**
       * The `CfrmsTableProvider` is use to enable some feature flags for the `CfrmsTable` component.
       * Feel free to remove this, as it's not required for the `CfrmsTable` component to work.
       */}
      <CfrmsTableProvider>
        {/**
         * The `DateRangePicker` component is used to render the date range picker UI.
         * It is used to filter the cfrms based on the selected date range it was created at.
         * The business logic for filtering the cfrms based on the selected date range is handled inside the component.
         */}
        <React.Suspense fallback={<Skeleton className="h-7 w-52" />}>
          <DateRangePicker
            triggerSize="sm"
            triggerClassName="ml-auto w-56 sm:w-60"
            align="end"
          />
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
          <CfrmsTable cfrmsPromise={cfrmsPromise} />
        </React.Suspense>
      </CfrmsTableProvider>
    </Shell>
  );
}
