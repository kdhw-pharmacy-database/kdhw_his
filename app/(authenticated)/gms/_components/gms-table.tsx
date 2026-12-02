'use client';
'use memo';

import * as React from 'react';

import { useDataTable } from '@/hooks/use-data-table';

import { DataTable } from '@/components/data-table/data-table';
import { DataTableToolbar } from '@/components/data-table/data-table-toolbar';
import { getGms } from '../_lib/queries';
import { DataTableFilterField, Gm } from '@/types';
import { GmsTableFloatingBar } from './gms-table-floating-bar';
import { GmsTableToolbarActions } from './gms-table-toolbar-actions';
import { getColumns } from './gms-table-columns';
import { useGmsTable } from './gms-table-provider';

interface GmsTableProps {
  gmsPromise: ReturnType<typeof getGms>;
}

export function GmsTable({ gmsPromise }: GmsTableProps) {
  // Feature flags for showcasing some additional features. Feel free to remove them.
  const { featureFlags } = useGmsTable();

  const { data, pageCount } = React.use(gmsPromise);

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
  const filterFields: DataTableFilterField<Gm>[] = [
    {
      label: 'gmRegId',
      value: 'gmRegId',
      placeholder: 'Filter ID...',
    },
  ];

  const { table } = useDataTable({
    data,
    columns: columns ?? [],
    pageCount: pageCount ?? 0,
    // optional props
    filterFields,
    // enableAdvgmedFilter: featureFlags.includes('advgmedFilter'),
    defaultPerPage: 10,
    defaultSort: 'gmProvidedDate.desc',
  });

  return (
    <DataTable
      table={table}
      floatingBar={
        featureFlags.includes('floatingBar') ? (
          <GmsTableFloatingBar table={table} />
        ) : null
      }
    >
      {/* {featureFlags.includes('advgmedFilter') ? (
        <DataTableAdvgmedToolbar table={table} filterFields={filterFields}>
          <GmsTableToolbarActions table={table} />
        </DataTableAdvgmedToolbar>
      ) : (
        <DataTableToolbar table={table} filterFields={filterFields}>
          <GmsTableToolbarActions table={table} />
        </DataTableToolbar>
      )} */}

      <DataTableToolbar table={table} filterFields={filterFields}>
        <GmsTableToolbarActions table={table} />
      </DataTableToolbar>
    </DataTable>
  );
}
