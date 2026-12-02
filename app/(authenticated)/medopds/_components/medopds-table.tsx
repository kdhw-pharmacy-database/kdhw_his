'use client';
'use memo';

import * as React from 'react';

import { useDataTable } from '@/hooks/use-data-table';

import { DataTable } from '@/components/data-table/data-table';
import { DataTableToolbar } from '@/components/data-table/data-table-toolbar';
import { getMedopds } from '../_lib/queries';
import { DataTableFilterField, Medopd } from '@/types';
import { MedopdsTableFloatingBar } from './medopds-table-floating-bar';
import { MedopdsTableToolbarActions } from './medopds-table-toolbar-actions';
import { getColumns } from './medopds-table-columns';
import { useMedopdsTable } from './medopds-table-provider';

interface MedopdsTableProps {
  medopdsPromise: ReturnType<typeof getMedopds>;
}

export function MedopdsTable({ medopdsPromise }: MedopdsTableProps) {
  // Feature flags for showcasing some additional features. Feel free to remove them.
  const { featureFlags } = useMedopdsTable();

  const { data, pageCount } = React.use(medopdsPromise);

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
  const filterFields: DataTableFilterField<Medopd>[] = [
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
          <MedopdsTableFloatingBar table={table} />
        ) : null
      }
    >
      {/* {featureFlags.includes('advgmedFilter') ? (
        <DataTableAdvgmedToolbar table={table} filterFields={filterFields}>
          <MedopdsTableToolbarActions table={table} />
        </DataTableAdvgmedToolbar>
      ) : (
        <DataTableToolbar table={table} filterFields={filterFields}>
          <MedopdsTableToolbarActions table={table} />
        </DataTableToolbar>
      )} */}

      <DataTableToolbar table={table} filterFields={filterFields}>
        <MedopdsTableToolbarActions table={table} />
      </DataTableToolbar>
    </DataTable>
  );
}
