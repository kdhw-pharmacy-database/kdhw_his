'use client';

import { DownloadIcon } from '@radix-ui/react-icons';
import { type Table } from '@tanstack/react-table';

import { exportTableToCSV } from '@/lib/export';
import { Button } from '@/components/ui/button';
import { Pnc } from '@/types';
import { DeletePncsDialog } from './delete-pnc-dialog';
import Link from 'next/link';
import { PlusIcon } from 'lucide-react';
import exportPncToExcel from './export-pncs';

import { useSearchParams } from 'next/navigation';
interface PncsTableToolbarActionsProps {
  table: Table<Pnc>;
}

export function PncsTableToolbarActions({
  table,
}: PncsTableToolbarActionsProps) {
  //pass search params to export
  const searchParams = useSearchParams();
  return (
    <div className="flex items-center gap-2">
      {table.getFilteredSelectedRowModel().rows.length > 0 ? (
        <DeletePncsDialog
          pncs={table
            .getFilteredSelectedRowModel()
            .rows.map((row) => row.original)}
          onSuccess={() => table.toggleAllRowsSelected(false)}
        />
      ) : null}
      {/* <CreatePncDialog /> */}
      <Link href={'pncs/create'}>
        <Button variant="outline" size="sm">
          <PlusIcon className="mr-2 size-4" aria-hidden="true" />
          New
        </Button>
      </Link>
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          // exportTableToCSV(table, {
          //   filename: 'pncs',
          //   excludeColumns: ['select', 'actions'],
          // })
          {
            const from = searchParams.get('from') ?? ''; // default value is "1"
            const to = searchParams.get('to') ?? ''; // default value is "1"
            const townships = searchParams.get('townships') ?? '';
            const clinics = searchParams.get('clinics') ?? '';
            exportPncToExcel(from, to, townships, clinics);
          }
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
