'use client';
'use memo';

import * as React from 'react';

import { useDataTable } from '@/hooks/use-data-table';
import { DataTable } from '@/components/data-table/data-table';
import { DataTableToolbar } from '@/components/data-table/data-table-toolbar';
import { getDeliverys } from '../_lib/queries';
import { DataTableFilterField, Delivery } from '@/types';
import { DeliverysTableFloatingBar } from './deliverys-table-floating-bar';
import { DeliverysTableToolbarActions } from './deliverys-table-toolbar-actions';
import { getColumns } from './deliverys-table-columns';
import { useDeliverysTable } from './deliverys-table-provider';

interface DeliverysTableProps {
  deliverysPromise: ReturnType<typeof getDeliverys>;
}

export function DeliverysTable({ deliverysPromise }: DeliverysTableProps) {
  // Feature flags for showcasing some additional features. Feel free to remove them.
  const { featureFlags } = useDeliverysTable();

  const { data, pageCount } = React.use(deliverysPromise);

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
  const filterFields: DataTableFilterField<Delivery>[] = [
    {
      label: 'deliRegId',
      value: 'deliRegId',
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
    defaultSort: 'deliProvidedDate.desc',
  });

  return (
    <DataTable
      table={table}
      floatingBar={
        featureFlags.includes('floatingBar') ? (
          <DeliverysTableFloatingBar table={table} />
        ) : null
      }
    >
      {/* {featureFlags.includes('advdeliveryedFilter') ? (
        <DataTableAdvdeliveryedToolbar table={table} filterFields={filterFields}>
          <DeliverysTableToolbarActions table={table} />
        </DataTableAdvdeliveryedToolbar>
      ) : (
        <DataTableToolbar table={table} filterFields={filterFields}>
          <DeliverysTableToolbarActions table={table} />
        </DataTableToolbar>
      )} */}

      <DataTableToolbar table={table} filterFields={filterFields}>
        <DeliverysTableToolbarActions table={table} />
      </DataTableToolbar>
    </DataTable>
  );
}
