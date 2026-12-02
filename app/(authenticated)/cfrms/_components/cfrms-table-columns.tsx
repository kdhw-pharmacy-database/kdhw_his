'use client';

import * as React from 'react';
import { DotsHorizontalIcon } from '@radix-ui/react-icons';
import { type ColumnDef } from '@tanstack/react-table';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { DataTableColumnHeader } from '@/components/data-table/data-table-column-header';
import { Cfrm } from '@/types';
import { DeleteCfrmsDialog } from './delete-cfrm-dialog';

import Link from 'next/link';
import {
  cfrmFbPersonOptions,
  regMaritalOptions,
  sexOptions,
  typeOfVisit,
  yesNoOptions,
} from '@/lib/constants';

export function getColumns(): ColumnDef<Cfrm>[] {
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
      accessorKey: 'cfrmRegCode',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="အကြံပြုစာအမှတ်စဉ်" />
      ),
      cell: ({ row }) => (
        <div className="w-20">{row.getValue('cfrmRegCode')}</div>
      ),
      enableSorting: false,
      enableHiding: false,
    },

    {
      accessorKey: 'cfrmFbPerson',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="အကြံပြုစာပေးသူ" />
      ),
      cell: ({ row }) => {
        const cfrmFbPersonValue: number = row.getValue('cfrmFbPerson') ?? 4;
        let fbPerson: any = '';

        if (cfrmFbPersonValue === 4) {
          fbPerson = row.original.cfrmFbPersonOther;
        }
        if (cfrmFbPersonValue < 4) {
          fbPerson =
            cfrmFbPersonOptions.find(
              (option: any) => option.value === cfrmFbPersonValue
            )?.label || 'Unknow';
        }

        return (
          <div className="flex w-[6.25rem] items-center">
            <span>{fbPerson}</span>
          </div>
        );
      },
    },
    {
      accessorKey: 'cfrmFbDate',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Date" />
      ),
      cell: ({ row }) => {
        const fbDate = row.getValue('cfrmFbDate') as Date; // Get the Date object
        const formattedDate = fbDate.toLocaleDateString(); // Convert it to a string
        return (
          <div className="flex w-[6.25rem] items-center">
            <span>{formattedDate}</span>
          </div>
        );
      },
    },
    {
      accessorKey: 'cfrmFbSex',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Gender" />
      ),
      cell: ({ row }) => {
        const cfrmFbSexValue = row.getValue('cfrmFbSex');
        const genderLabel =
          sexOptions.find((option: any) => option.value === cfrmFbSexValue)
            ?.label || 'Unknown';

        return (
          <div className="flex w-[6.25rem] items-center">
            <span>{genderLabel}</span>
          </div>
        );
      },
    },
    {
      accessorKey: 'cfrmFbAge',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Age" />
      ),
      cell: ({ row }) => {
        return <div className="w-20">{row.getValue('cfrmFbAge')}</div>;
      },
    },
    {
      accessorKey: 'village',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Village" />
      ),
      cell: ({ row }) => {
        const org = row.getValue('village') as { villageName: string };
        return (
          <div className="flex w-[6.25rem] items-center">
            <span>{`${org?.villageName} `}</span>
          </div>
        );
      },
    },
    {
      accessorKey: 'division', // Or another key if necessary
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Division" />
      ),
      cell: ({ row }) => {
        const village = (row.original as any).village;
        const divisionName = village?.township?.division?.divName;

        return (
          <div className="flex w-[6.25rem] items-center">
            <span>{divisionName || 'N/A'}</span>
          </div>
        );
      },
    },
    {
      accessorKey: 'organization',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Organization" />
      ),
      cell: ({ row }) => {
        const org = row.getValue('organization') as { orgShortName: string };
        return (
          <div className="flex w-[6.25rem] items-center">
            <span>{`${org?.orgShortName} `}</span>
          </div>
        );
      },
    },
    {
      accessorKey: 'cfrmFbInsert',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Inserted At" />
      ),
      cell: ({ row }) => {
        const anInsert = row.getValue('cfrmFbInsert') as Date;
        const formattedDate = anInsert?.toLocaleDateString();
        return (
          <div className="flex w-[6.25rem] items-center">
            <span className="capitalize">{formattedDate}</span>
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
        const [showUpdateCfrmSheet, setShowUpdateCfrmSheet] =
          React.useState(false);
        const [showDeleteCfrmDialog, setShowDeleteCfrmDialog] =
          React.useState(false);

        return (
          <>
            {/* <UpdateCfrmSheet
              open={showUpdateCfrmSheet}
              onOpenChange={setShowUpdateCfrmSheet}
              cfrm={row.original}
            /> */}
            <DeleteCfrmsDialog
              open={showDeleteCfrmDialog}
              onOpenChange={setShowDeleteCfrmDialog}
              cfrms={[row.original]}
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
                    href={'/cfrms/' + row.original.cfrmRegCode}
                  >
                    View
                  </Link>
                </DropdownMenuItem> */}
                <DropdownMenuItem>
                  <Link
                    className="w-full"
                    // href={'/cfrms/' + row.original.cfrmRegCode + '/edit'}
                    href={'/cfrms/' + row.original.id + '/edit'}
                  >
                    Edit
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onSelect={() => setShowDeleteCfrmDialog(true)}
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
