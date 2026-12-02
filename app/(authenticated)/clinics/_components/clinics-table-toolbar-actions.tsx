'use client';

import { DownloadIcon } from '@radix-ui/react-icons';
import { type Table } from '@tanstack/react-table';

import { exportTableToCSV } from '@/lib/export';
import { Button } from '@/components/ui/button';
import { Clinic } from '@/types';
import { DeleteClinicsDialog } from './delete-clinic-dialog';
import { CreateClinicDialog } from './create-clinic-dialog';
// import { Clinic } from '@/types/types-clinics';
// import { DeleteClinicsDialog } from './delete-clinic-dialog';

// import { CreateClinicDialog } from './create-clinic-dialog';

interface ClinicsTableToolbarActionsProps {
  table: Table<Clinic>;
}

export function ClinicsTableToolbarActions({
  table,
}: ClinicsTableToolbarActionsProps) {
  return (
    <div className="flex items-center gap-2">
      {table.getFilteredSelectedRowModel().rows.length > 0 ? (
        <DeleteClinicsDialog
          clinics={table
            .getFilteredSelectedRowModel()
            .rows.map((row) => row.original)}
          onSuccess={() => table.toggleAllRowsSelected(false)}
        />
      ) : null}
      <CreateClinicDialog />
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          exportTableToCSV(table, {
            filename: 'clinics',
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
