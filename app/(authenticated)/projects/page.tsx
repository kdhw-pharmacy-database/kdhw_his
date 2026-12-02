'use memo';

import * as React from 'react';
import type { SearchParams } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTableSkeleton } from '@/components/data-table/data-table-skeleton';
import { DateRangePicker } from '@/components/date-range-picker';
import { Shell } from '@/components/shell';
import { searchProjectParamsSchema } from './_lib/validations';
import { getProjects } from './_lib/queries';
import { ProjectsTableProvider } from './_components/projects-table-provider';
import { ProjectsTable } from './_components/projects-table';

export interface IndexPageProps {
  searchParams: Promise<SearchParams>;
}

export default async function IndexProjectsPage({
  searchParams,
}: IndexPageProps) {
  const search = searchProjectParamsSchema.parse(await searchParams);

  const projectsPromise = getProjects(search);

  return (
    <Shell className="gap-2">
      {/**
       * The `ProjectsTableProvider` is use to enable some feature flags for the `ProjectsTable` component.
       * Feel free to remove this, as it's not required for the `ProjectsTable` component to work.
       */}
      <ProjectsTableProvider>
        {/**
         * The `DateRangePicker` component is used to render the date range picker UI.
         * It is used to filter the projects based on the selected date range it was created at.
         * The business logic for filtering the projects based on the selected date range is handled inside the component.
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
          <ProjectsTable projectsPromise={projectsPromise} />
        </React.Suspense>
      </ProjectsTableProvider>
    </Shell>
  );
}
