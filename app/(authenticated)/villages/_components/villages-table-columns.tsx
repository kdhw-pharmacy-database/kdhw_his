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
import { Village } from '@/types';
import { DeleteVillagesDialog } from './delete-village-dialog';
import { UpdateVillageSheet } from './update-village-sheet';
import Link from 'next/link';

export function getColumns(): ColumnDef<Village>[] {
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
      accessorKey: 'villageCode',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Village ID" />
      ),
      cell: ({ row }) => (
        <div className="w-30">{row.getValue('villageCode')}</div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'villageName',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Name" />
      ),
      cell: ({ row }) => {
        return (
          <div className="flex space-x-2">
            <span className="max-w-[31.25rem] truncate font-medium">
              {row.getValue('villageName')}
            </span>
          </div>
        );
      },
    },
    {
      accessorKey: 'tspId',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Township" />
      ),
      cell: ({ row }) => {
        return (
          <div className="flex w-[6rem] items-center">
            <span className="capitalize">{row.getValue('tspId')}</span>
          </div>
        );
      },
      filterFn: (row, id, value) => {
        return Array.isArray(value) && value.includes(row.getValue(id));
      },
    },

    {
      accessorKey: 'tspIdeho',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="EHO Township" />
      ),
      cell: ({ row }) => {
        return (
          <div className="flex w-[6rem] items-center">
            <span className="capitalize">{row.getValue('tspIdeho')}</span>
          </div>
        );
      },
      filterFn: (row, id, value) => {
        return Array.isArray(value) && value.includes(row.getValue(id));
      },
    },

    {
      accessorKey: 'villageFemalePop',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Female" />
      ),
      cell: ({ row }) => {
        return (
          <div className="flex w-[6rem] items-center">
            <span className="capitalize">
              {row.getValue('villageFemalePop')}
            </span>
          </div>
        );
      },
      filterFn: (row, id, value) => {
        return Array.isArray(value) && value.includes(row.getValue(id));
      },
    },

    {
      accessorKey: 'villageMalePop',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Male" />
      ),
      cell: ({ row }) => {
        return (
          <div className="flex w-[6rem] items-center">
            <span className="capitalize">{row.getValue('villageMalePop')}</span>
          </div>
        );
      },
      filterFn: (row, id, value) => {
        return Array.isArray(value) && value.includes(row.getValue(id));
      },
    },

    {
      id: 'actions',
      cell: function Cell({ row }) {
        const [isUpdatePending, startUpdateTransition] = React.useTransition();
        const [showUpdateVillageSheet, setShowUpdateVillageSheet] =
          React.useState(false);
        const [showDeleteVillageDialog, setShowDeleteVillageDialog] =
          React.useState(false);

        return (
          <>
            <UpdateVillageSheet
              open={showUpdateVillageSheet}
              onOpenChange={setShowUpdateVillageSheet}
              village={row.original}
            />
            <DeleteVillagesDialog
              open={showDeleteVillageDialog}
              onOpenChange={setShowDeleteVillageDialog}
              villages={[row.original]}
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
                  <Link
                    className="w-full"
                    href={'/villages/' + row.original.id}
                  >
                    View
                  </Link>
                </DropdownMenuItem> */}
                <DropdownMenuItem
                  onSelect={() => setShowUpdateVillageSheet(true)}
                >
                  Edit
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onSelect={() => setShowDeleteVillageDialog(true)}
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
