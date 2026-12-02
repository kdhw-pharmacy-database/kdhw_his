'use client';
'use memo';

import * as React from 'react';

import { useDataTable } from '@/hooks/use-data-table';

import { DataTable } from '@/components/data-table/data-table';
import { DataTableToolbar } from '@/components/data-table/data-table-toolbar';
import { getRhs } from '../_lib/queries';
import { DataTableFilterField, Rh } from '@/types';
import { RhsTableFloatingBar } from './rhs-table-floating-bar';
import { RhsTableToolbarActions } from './rhs-table-toolbar-actions';
import { getColumns } from './rhs-table-columns';
import { useRhsTable } from './rhs-table-provider';

interface RhsTableProps {
  rhsPromise: ReturnType<typeof getRhs>;
}

export function RhsTable({ rhsPromise }: RhsTableProps) {
  // Feature flags for showcasing some additional features. Feel free to remove them.
  const { featureFlags } = useRhsTable();

  const { data, pageCount } = React.use(rhsPromise);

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
  const filterFields: DataTableFilterField<Rh>[] = [
    {
      label: 'rhRegId',
      value: 'rhRegId',
      placeholder: 'Filter ID...',
    },
  ];

  const { table } = useDataTable({
    data,
    columns: columns ?? [],
    pageCount: pageCount ?? 0,
    // optional props
    filterFields,
    // enableAdvrhedFilter: featureFlags.includes('advrhedFilter'),
    defaultPerPage: 10,
    defaultSort: 'rhProvidedDate.desc',
  });

  return (
    <DataTable
      table={table}
      floatingBar={
        featureFlags.includes('floatingBar') ? (
          <RhsTableFloatingBar table={table} />
        ) : null
      }
    >
      {/* {featureFlags.includes('advrhedFilter') ? (
        <DataTableAdvrhedToolbar table={table} filterFields={filterFields}>
          <RhsTableToolbarActions table={table} />
        </DataTableAdvrhedToolbar>
      ) : (
        <DataTableToolbar table={table} filterFields={filterFields}>
          <RhsTableToolbarActions table={table} />
        </DataTableToolbar>
      )} */}

      <DataTableToolbar table={table} filterFields={filterFields}>
        <RhsTableToolbarActions table={table} />
      </DataTableToolbar>
    </DataTable>
  );
}
