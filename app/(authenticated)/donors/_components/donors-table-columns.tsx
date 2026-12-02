'use client';

import * as React from 'react';
import { DotsHorizontalIcon } from '@radix-ui/react-icons';
import { type ColumnDef } from '@tanstack/react-table';
import { toast } from 'sonner';

import { getErrorMessage } from '@/lib/handle-error';
import { formatDate } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { DataTableColumnHeader } from '@/components/data-table/data-table-column-header';
import { Donor } from '@/types';
import { DeleteDonorsDialog } from './delete-donor-dialog';
import { UpdateDonorSheet } from './update-donor-sheet';
import Link from 'next/link';

export function getColumns(): ColumnDef<Donor>[] {
  return [
    {
      id: 'select',
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && 'indeterminate')
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
          className="translate-y-0.5"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
          className="translate-y-0.5"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'donorId',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Donor ID" />
      ),
      cell: ({ row }) => <div className="w-40">{row.getValue('donorId')}</div>,
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'donorName',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Name" />
      ),
      cell: ({ row }) => {
        return (
          <div className="flex space-x-2">
            <span className="max-w-[31.25rem] truncate font-medium">
              {row.getValue('donorName')}
            </span>
          </div>
        );
      },
    },

    {
      accessorKey: 'donorShortName',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Short Name" />
      ),
      cell: ({ row }) => {
        return (
          <div className="flex space-x-2">
            <span className="max-w-[31.25rem] truncate font-medium">
              {row.getValue('donorShortName')}
            </span>
          </div>
        );
      },
    },
    {
      accessorKey: 'startDate',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Start Date" />
      ),
      cell: ({ row }) => {
        const startDate = row.getValue('startDate') as Date; // Get the Date object
        const formattedDate = startDate?.toLocaleDateString(); // Convert it to a string
        return (
          <div className="flex w-[6.25rem] items-center">
            <span>{formattedDate}</span>
          </div>
        );
      },
    },
    {
      accessorKey: 'endDate',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="End Date" />
      ),
      cell: ({ row }) => {
        const endDate = row.getValue('endDate') as Date; // Get the Date object
        const formattedDate = endDate?.toLocaleDateString(); // Convert it to a string
        return (
          <div className="flex w-[6.25rem] items-center">
            <span>{formattedDate}</span>
          </div>
        );
      },
    },

    {
      id: 'actions',
      cell: function Cell({ row }) {
        const [isUpdatePending, startUpdateTransition] = React.useTransition();
        const [showUpdateDonorSheet, setShowUpdateDonorSheet] =
          React.useState(false);
        const [showDeleteDonorDialog, setShowDeleteDonorDialog] =
          React.useState(false);

        return (
          <>
            <UpdateDonorSheet
              open={showUpdateDonorSheet}
              onOpenChange={setShowUpdateDonorSheet}
              donor={row.original}
            />
            <DeleteDonorsDialog
              open={showDeleteDonorDialog}
              onOpenChange={setShowDeleteDonorDialog}
              donors={[row.original]}
              showTrigger={false}
              onSuccess={() => row.toggleSelected(false)}
            />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  aria-label="Open menu"
                  variant="ghost"
                  className="flex size-8 p-0 data-[state=open]:bg-muted"
                >
                  <DotsHorizontalIcon className="size-4" aria-hidden="true" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40">
                {/* <DropdownMenuItem>
                  <Link className="w-full" href={'/donors/' + row.original.id}>
                    View
                  </Link>
                </DropdownMenuItem> */}
                <DropdownMenuItem
                  onSelect={() => setShowUpdateDonorSheet(true)}
                >
                  Edit
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onSelect={() => setShowDeleteDonorDialog(true)}
                >
                  Delete
                  <DropdownMenuShortcut>⌘⌫</DropdownMenuShortcut>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        );
      },
    },
  ];
}
