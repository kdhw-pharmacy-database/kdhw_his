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
import { VillageOrgProj } from '@/types';
import { DeleteVillageOrgProjsDialog } from './delete-villageOrgProj-dialog';
import { UpdateVillageOrgProjSheet } from './update-villageOrgProj-sheet';

export function getColumns(): ColumnDef<VillageOrgProj>[] {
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
        <DataTableColumnHeader column={column} title="Village Code" />
      ),
      cell: ({ row }) => {
        // const village = row.getValue('village') as { villageName: string };
        return (
          <div className="flex items-center">{row.getValue('villageCode')}</div>
        );
      },
      // filterFn: (row, id, value) => {
      //   return Array.isArray(value) && value.includes(row.getValue(id));
      // },
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'village',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Village" />
      ),
      cell: ({ row }) => {
        const village = row.getValue('village') as { villageName: string };
        return <div className="flex items-center">{village?.villageName}</div>;
      },
      // filterFn: (row, id, value) => {
      //   return Array.isArray(value) && value.includes(row.getValue(id));
      // },
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'clnCode',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Clinic Code" />
      ),
      cell: ({ row }) => {
        // const village = row.getValue('village') as { villageName: string };
        return (
          <div className="flex items-center">{row.getValue('clnCode')}</div>
        );
      },
      // filterFn: (row, id, value) => {
      //   return Array.isArray(value) && value.includes(row.getValue(id));
      // },
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'clinic',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Clinic" />
      ),
      cell: ({ row }) => {
        const clinic = row.getValue('clinic') as { clnName: string };
        return <div className="flex items-center">{clinic?.clnName}</div>;
      },
      // filterFn: (row, id, value) => {
      //   return Array.isArray(value) && value.includes(row.getValue(id));
      // },
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'project',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Project" />
      ),
      cell: ({ row }) => {
        const project = row.getValue('project') as { projectName: string };
        return <div className="flex items-center">{project?.projectName}</div>;
      },
      // filterFn: (row, id, value) => {
      //   return Array.isArray(value) && value.includes(row.getValue(id));
      // },
      enableSorting: false,
      enableHiding: false,
    },

    {
      id: 'actions',
      cell: function Cell({ row }) {
        const [isUpdatePending, startUpdateTransition] = React.useTransition();
        const [
          showUpdateVillageOrgProjSheet,
          setShowUpdateVillageOrgProjSheet,
        ] = React.useState(false);
        const [
          showDeleteVillageOrgProjDialog,
          setShowDeleteVillageOrgProjDialog,
        ] = React.useState(false);

        return (
          <>
            <UpdateVillageOrgProjSheet
              open={showUpdateVillageOrgProjSheet}
              onOpenChange={setShowUpdateVillageOrgProjSheet}
              VillageOrgProj={row.original}
            />
            <DeleteVillageOrgProjsDialog
              open={showDeleteVillageOrgProjDialog}
              onOpenChange={setShowDeleteVillageOrgProjDialog}
              villageOrgProjs={[row.original]}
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
                  <Link className="w-full" href={'/villageOrgProjs/' + row.original.id}>
                    View
                  </Link>
                </DropdownMenuItem> */}
                <DropdownMenuItem
                  onSelect={() => setShowUpdateVillageOrgProjSheet(true)}
                >
                  Edit
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onSelect={() => setShowDeleteVillageOrgProjDialog(true)}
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
