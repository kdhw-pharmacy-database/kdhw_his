'use client';
'use memo';

import * as React from 'react';

import { useDataTable } from '@/hooks/use-data-table';

import { DataTable } from '@/components/data-table/data-table';
import { DataTableToolbar } from '@/components/data-table/data-table-toolbar';
import { getIpds } from '../_lib/queries';
import { DataTableFilterField, Ipd } from '@/types';
import { IpdsTableFloatingBar } from './ipds-table-floating-bar';
import { IpdsTableToolbarActions } from './ipds-table-toolbar-actions';
import { getColumns } from './ipds-table-columns';
import { useIpdsTable } from './ipds-table-provider';

interface IpdsTableProps {
  ipdsPromise: ReturnType<typeof getIpds>;
}

export function IpdsTable({ ipdsPromise }: IpdsTableProps) {
  // Feature flags for showcasing some additional features. Feel free to remove them.
  const { featureFlags } = useIpdsTable();

  const { data, pageCount } = React.use(ipdsPromise);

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
  const filterFields: DataTableFilterField<Ipd>[] = [
    {
      label: 'ipdRegId',
      value: 'ipdRegId',
      placeholder: 'Filter ID...',
    },
  ];

  const { table } = useDataTable({
    data,
    columns: columns ?? [],
    pageCount: pageCount ?? 0,
    // optional props
    filterFields,
    // enableAdvgsurgFilter: featureFlags.includes('advgsurgFilter'),
    defaultPerPage: 10,
    defaultSort: 'ipdProvidedDate.desc',
  });

  return (
    <DataTable
      table={table}
      floatingBar={
        featureFlags.includes('floatingBar') ? (
          <IpdsTableFloatingBar table={table} />
        ) : null
      }
    >
      {/* {featureFlags.includes('advgsurgFilter') ? (
        <DataTableAdvgsurgToolbar table={table} filterFields={filterFields}>
          <IpdsTableToolbarActions table={table} />
        </DataTableAdvgsurgToolbar>
      ) : (
        <DataTableToolbar table={table} filterFields={filterFields}>
          <IpdsTableToolbarActions table={table} />
        </DataTableToolbar>
      )} */}

      <DataTableToolbar table={table} filterFields={filterFields}>
        <IpdsTableToolbarActions table={table} />
      </DataTableToolbar>
    </DataTable>
  );
}
