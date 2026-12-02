'use client';

import { DownloadIcon } from '@radix-ui/react-icons';
import { type Table } from '@tanstack/react-table';

import { exportTableToCSV } from '@/lib/export';
import { Button } from '@/components/ui/button';
import { Gm } from '@/types';
import { DeleteGmsDialog } from './delete-gm-dialog';
import Link from 'next/link';
import { PlusIcon } from 'lucide-react';
import exportGmToExcel from './export-gms';

import { useSearchParams } from 'next/navigation';
interface GmsTableToolbarActionsProps {
  table: Table<Gm>;
}

export function GmsTableToolbarActions({ table }: GmsTableToolbarActionsProps) {
  //pass search params to export
  const searchParams = useSearchParams();
  return (
    <div className="flex items-center gap-2">
      {table.getFilteredSelectedRowModel().rows.length > 0 ? (
        <DeleteGmsDialog
          gms={table
            .getFilteredSelectedRowModel()
            .rows.map((row) => row.original)}
          onSuccess={() => table.toggleAllRowsSelected(false)}
        />
      ) : null}
      {/* <CreateGmDialog /> */}
      <Link href={'gms/create'}>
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
          //   filename: 'gms',
          //   excludeColumns: ['select', 'actions'],
          // })
          {
            const from = searchParams.get('from') ?? ''; // default value is "1"
            const to = searchParams.get('to') ?? ''; // default value is "1"

            exportGmToExcel(from, to);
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
