'use client';
'use memo';

import * as React from 'react';

import { useDataTable } from '@/hooks/use-data-table';

import { DataTable } from '@/components/data-table/data-table';
import { DataTableToolbar } from '@/components/data-table/data-table-toolbar';
import { getPncs } from '../_lib/queries';
import { DataTableFilterField, Pnc } from '@/types';
import { PncsTableFloatingBar } from './pncs-table-floating-bar';
import { PncsTableToolbarActions } from './pncs-table-toolbar-actions';
import { getColumns } from './pncs-table-columns';
import { usePncsTable } from './pncs-table-provider';

interface PncsTableProps {
  pncsPromise: ReturnType<typeof getPncs>;
}

export function PncsTable({ pncsPromise }: PncsTableProps) {
  // Feature flags for showcasing some additional features. Feel free to remove them.
  const { featureFlags } = usePncsTable();

  const { data, pageCount } = React.use(pncsPromise);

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
  const filterFields: DataTableFilterField<Pnc>[] = [
    {
      label: 'pnRegId',
      value: 'pnRegId',
      placeholder: 'Filter ID...',
    },
  ];

  const { table } = useDataTable({
    data,
    columns: columns ?? [],
    pageCount: pageCount ?? 0,
    // optional props
    filterFields,
    // enableAdvpncedFilter: featureFlags.includes('advpncedFilter'),
    defaultPerPage: 10,
    defaultSort: 'pnProvidedDate.desc',
  });

  return (
    <DataTable
      table={table}
      floatingBar={
        featureFlags.includes('floatingBar') ? (
          <PncsTableFloatingBar table={table} />
        ) : null
      }
    >
      {/* {featureFlags.includes('advpncedFilter') ? (
        <DataTableAdvpncedToolbar table={table} filterFields={filterFields}>
          <PncsTableToolbarActions table={table} />
        </DataTableAdvpncedToolbar>
      ) : (
        <DataTableToolbar table={table} filterFields={filterFields}>
          <PncsTableToolbarActions table={table} />
        </DataTableToolbar>
      )} */}

      <DataTableToolbar table={table} filterFields={filterFields}>
        <PncsTableToolbarActions table={table} />
      </DataTableToolbar>
    </DataTable>
  );
}
