'use client';
'use memo';

import * as React from 'react';

// import { VillageOrgProj, type DataTableFilterField } from '@/types';

import { useDataTable } from '@/hooks/use-data-table';
import { DataTableAdvancedToolbar } from '@/components/data-table/advanced/data-table-advanced-toolbar';
import { DataTable } from '@/components/data-table/data-table';
import { DataTableToolbar } from '@/components/data-table/data-table-toolbar';
import { getVillageOrgProjs } from '../_lib/queries';
import { DataTableFilterField, VillageOrgProj } from '@/types';
import { VillageOrgProjsTableFloatingBar } from './villageOrgProjs-table-floating-bar';
import { VillageOrgProjsTableToolbarActions } from './villageOrgProjs-table-toolbar-actions';
import { getColumns } from './villageOrgProjs-table-columns';
import { useVillageOrgProjsTable } from './villageOrgProjs-table-provider';

interface VillageOrgProjsTableProps {
  villageOrgProjsPromise: ReturnType<typeof getVillageOrgProjs>;
}

export function VillageOrgProjsTable({
  villageOrgProjsPromise,
}: VillageOrgProjsTableProps) {
  // Feature flags for showcasing some additional features. Feel free to remove them.
  const { featureFlags } = useVillageOrgProjsTable();

  const { data, pageCount } = React.use(villageOrgProjsPromise);

  // Memoize the columns so they don't re-render on every render
  const columns = React.useMemo(() => getColumns(), []);

  /**
   * This component can render either a faceted filter or a search fiPlter based on the `options` prop.
   *
   * @prop options - An array of objects, each representing a filter option. If provided, a faceted filter is rendered. If not, a search filter is rendered.
   *
   * Each `option` object has the following properties:
   * @prop {string} label - The label for the filter option.
   * @prop {string} value - The value for the filter option.
   * @prop {React.ReactNode} [icon] - An optional icon to display next to the label.
   * @prop {boolean} [withCount] - An optional boolean to display the count of the filter option.
   */
  const filterFields: DataTableFilterField<VillageOrgProj>[] = [
    {
      label: 'villageCode',
      value: 'villageCode',
      placeholder: 'Filter...',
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
    defaultSort: 'villageCode.desc',
  });

  return (
    <DataTable
      table={table}
      floatingBar={
        featureFlags.includes('floatingBar') ? (
          <VillageOrgProjsTableFloatingBar table={table} />
        ) : null
      }
    >
      {/* {featureFlags.includes('advancedFilter') ? (
        <DataTableAdvancedToolbar table={table} filterFields={filterFields}>
          <VillageOrgProjsTableToolbarActions table={table} />
        </DataTableAdvancedToolbar>
      ) : (
        <DataTableToolbar table={table} filterFields={filterFields}>
          <VillageOrgProjsTableToolbarActions table={table} />
        </DataTableToolbar>
      )} */}

      <DataTableToolbar table={table} filterFields={filterFields}>
        <VillageOrgProjsTableToolbarActions table={table} />
      </DataTableToolbar>
    </DataTable>
  );
}
