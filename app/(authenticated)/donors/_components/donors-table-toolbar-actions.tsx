'use client';

import { DownloadIcon } from '@radix-ui/react-icons';
import { type Table } from '@tanstack/react-table';

import { exportTableToCSV } from '@/lib/export';
import { Button } from '@/components/ui/button';
import { Donor } from '@/types';
import { DeleteDonorsDialog } from './delete-donor-dialog';
import { CreateDonorDialog } from './create-donor-dialog';
// import { Donor } from '@/types/types-donors';
// import { DeleteDonorsDialog } from './delete-donor-dialog';

// import { CreateDonorDialog } from './create-donor-dialog';

interface DonorsTableToolbarActionsProps {
  table: Table<Donor>;
}

export function DonorsTableToolbarActions({
  table,
}: DonorsTableToolbarActionsProps) {
  return (
    <div className="flex items-center gap-2">
      {table.getFilteredSelectedRowModel().rows.length > 0 ? (
        <DeleteDonorsDialog
          donors={table
            .getFilteredSelectedRowModel()
            .rows.map((row) => row.original)}
          onSuccess={() => table.toggleAllRowsSelected(false)}
        />
      ) : null}
      <CreateDonorDialog />
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          exportTableToCSV(table, {
            filename: 'donors',
            excludeColumns: ['select', 'actions'],
          })
        }
      >
        <DownloadIcon className="mr-2 size-4" aria-hidden="true" />
        Export
      </Button>
      {/**
       * Other actions can be added here.
       * For example, import, view, etc.
       */}
    </div>
  );
}
