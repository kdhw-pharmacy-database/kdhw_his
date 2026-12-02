'use memo';

import * as React from 'react';
import type { SearchParams } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTableSkeleton } from '@/components/data-table/data-table-skeleton';
import { DateRangePicker } from '@/components/date-range-picker';
import { Shell } from '@/components/shell';
import { searchSurgopdParamsSchema } from './_lib/validations';
import { getSurgopds } from './_lib/queries';
import { SurgopdsTableProvider } from './_components/surgopds-table-provider';
import { SurgopdsTable } from './_components/surgopds-table';
import { getCookie } from '@/lib/serverUtils';
import NotAuthorized from '@/components/not-authorized';

export interface IndexPageProps {
  searchParams: SearchParams;
}

export default async function IndexSurgPage({ searchParams }: IndexPageProps) {
  if ((await getCookie('projectId')) !== 'P-990')
    return <NotAuthorized></NotAuthorized>;
  const search = searchSurgopdParamsSchema.parse(searchParams);

  const surgopdsPromise = getSurgopds(search);

  return (
    <Shell className="gap-2">
      {/**
       * The `SurgopdsTableProvider` is use to enable some feature flags for the `SurgopdsTable` component.
       * Feel free to remove this, as it's not required for the `SurgopdsTable` component to work.
       */}
      <SurgopdsTableProvider>
        {/**
         * The `DateRangePicker` component is used to render the date range picker UI.
         * It is used to filter the surgopds based on the selected date range it was created at.
         * The business logic for filtering the surgopds based on the selected date range is handled inside the component.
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
          <SurgopdsTable surgopdsPromise={surgopdsPromise} />
        </React.Suspense>
      </SurgopdsTableProvider>
    </Shell>
  );
}
