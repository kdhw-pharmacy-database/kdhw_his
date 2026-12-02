'use client';

import { DownloadIcon } from '@radix-ui/react-icons';
import { type Table } from '@tanstack/react-table';

import { exportTableToCSV } from '@/lib/export';
import { Button } from '@/components/ui/button';
import { Anc } from '@/types';
import { DeleteAncsDialog } from './delete-anc-dialog';
import Link from 'next/link';
import { PlusIcon } from 'lucide-react';
import exportAncToExcel from './export-ancs';

import { useSearchParams } from 'next/navigation';
interface AncsTableToolbarActionsProps {
  table: Table<Anc>;
}

export function AncsTableToolbarActions({
  table,
}: AncsTableToolbarActionsProps) {
  //pass search params to export
  const searchParams = useSearchParams();
  return (
    <div className="flex items-center gap-2">
      {table.getFilteredSelectedRowModel().rows.length > 0 ? (
        <DeleteAncsDialog
          ancs={table
            .getFilteredSelectedRowModel()
            .rows.map((row) => row.original)}
          onSuccess={() => table.toggleAllRowsSelected(false)}
        />
      ) : null}
      {/* <CreateAncDialog /> */}
      <Link href={'ancs/create'}>
        <Button variant="outline" size="sm">
          <PlusIcon className="mr-2 size-4" aria-hidden="true" />
          New
        </Button>
      </Link>
      <Button
        variant="outline"
        size="sm"
        onClick={() => {
          const from = searchParams.get('from') ?? ''; // default value is "1"
          const to = searchParams.get('to') ?? ''; // default value is "1"
          const townships = searchParams.get('townships') ?? '';
          const clinics = searchParams.get('clinics') ?? '';
          exportAncToExcel(from, to, townships, clinics);
        }}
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
