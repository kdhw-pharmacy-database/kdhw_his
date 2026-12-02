'use client';
'use memo';

import * as React from 'react';

import { useDataTable } from '@/hooks/use-data-table';

import { DataTable } from '@/components/data-table/data-table';
import { DataTableToolbar } from '@/components/data-table/data-table-toolbar';
import { getSurgopds } from '../_lib/queries';
import { DataTableFilterField, Surgopd } from '@/types';
import { SurgopdsTableFloatingBar } from './surgopds-table-floating-bar';
import { SurgopdsTableToolbarActions } from './surgopds-table-toolbar-actions';
import { getColumns } from './surgopds-table-columns';
import { useSurgopdsTable } from './surgopds-table-provider';

interface SurgopdsTableProps {
  surgopdsPromise: ReturnType<typeof getSurgopds>;
}

export function SurgopdsTable({ surgopdsPromise }: SurgopdsTableProps) {
  // Feature flags for showcasing some additional features. Feel free to remove them.
  const { featureFlags } = useSurgopdsTable();

  const { data, pageCount } = React.use(surgopdsPromise);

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
  const filterFields: DataTableFilterField<Surgopd>[] = [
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
    // enableAdvgsurgFilter: featureFlags.includes('advgsurgFilter'),
    defaultPerPage: 10,
    defaultSort: 'gmProvidedDate.desc',
  });

  return (
    <DataTable
      table={table}
      floatingBar={
        featureFlags.includes('floatingBar') ? (
          <SurgopdsTableFloatingBar table={table} />
        ) : null
      }
    >
      {/* {featureFlags.includes('advgsurgFilter') ? (
        <DataTableAdvgsurgToolbar table={table} filterFields={filterFields}>
          <SurgopdsTableToolbarActions table={table} />
        </DataTableAdvgsurgToolbar>
      ) : (
        <DataTableToolbar table={table} filterFields={filterFields}>
          <SurgopdsTableToolbarActions table={table} />
        </DataTableToolbar>
      )} */}

      <DataTableToolbar table={table} filterFields={filterFields}>
        <SurgopdsTableToolbarActions table={table} />
      </DataTableToolbar>
    </DataTable>
  );
}
