'use client';
'use memo';

import * as React from 'react';

import { useDataTable } from '@/hooks/use-data-table';
// import { DataTableAdvfpedToolbar } from '@/components/data-table/advance/data-table-advance-toolbar';
import { DataTable } from '@/components/data-table/data-table';
import { DataTableToolbar } from '@/components/data-table/data-table-toolbar';
import { getFps } from '../_lib/queries';
import { DataTableFilterField, Fp } from '@/types';
import { FpsTableFloatingBar } from './fps-table-floating-bar';
import { FpsTableToolbarActions } from './fps-table-toolbar-actions';
import { getColumns } from './fps-table-columns';
import { useFpsTable } from './fps-table-provider';

interface FpsTableProps {
  fpsPromise: ReturnType<typeof getFps>;
}

export function FpsTable({ fpsPromise }: FpsTableProps) {
  // Feature flags for showcasing some additional features. Feel free to remove them.
  const { featureFlags } = useFpsTable();

  const { data, pageCount } = React.use(fpsPromise);

  // Memoize the columns so they don't re-render on every render
  const columns = React.useMemo(() => getColumns(), []);

  /**
   * This component can render either a faceted filter or a search filter based on the `options` prop.
   *
   * @prop options - An array of objects, each representing a filter option. If provided, a faceted filter is rendered. If not, a search filter is rendered.
   *
   * Each `option` object has the following properties:
   * @prop {string} label - The label for the filter option.
   * @prop {string} value - The value for the filter option.
   * @prop {React.ReactNode} [icon] - An optional icon to display next to the label.
   * @prop {boolean} [withCount] - An optional boolean to display the count of the filter option.
   */
  const filterFields: DataTableFilterField<Fp>[] = [
    {
      label: 'fpRegId',
      value: 'fpRegId',
      placeholder: 'Filter ID...',
    },
  ];

  const { table } = useDataTable({
    data,
    columns: columns ?? [],
    pageCount: pageCount ?? 0,
    // optional props
    filterFields,
    enableAdvancedFilter: featureFlags.includes('advancedFilter'),
    defaultPerPage: 10,
    defaultSort: 'fpProvidedDate.desc',
  });

  return (
    <DataTable
      table={table}
      floatingBar={
        featureFlags.includes('floatingBar') ? (
          <FpsTableFloatingBar table={table} />
        ) : null
      }
    >
      {/* {featureFlags.includes('advanceFilter') ? (
        <DataTableAdvfpedToolbar table={table} filterFields={filterFields}>
          <FpsTableToolbarActions table={table} />
        </DataTableAdvfpedToolbar>
      ) : (
        <DataTableToolbar table={table} filterFields={filterFields}>
          <FpsTableToolbarActions table={table} />
        </DataTableToolbar>
      )} */}

      <DataTableToolbar table={table} filterFields={filterFields}>
        <FpsTableToolbarActions table={table} />
      </DataTableToolbar>
    </DataTable>
  );
}
