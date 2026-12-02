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
import { Fp } from '@/types';
import { DeleteFpsDialog } from './delete-fp-dialog';

import Link from 'next/link';
import {
  regMaritalOptions,
  sexOptions,
  typeOfVisit,
  yesNoOptions,
} from '@/lib/constants';
import { calculateAge } from '@/lib/utils';

export function getColumns(): ColumnDef<Fp>[] {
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
      accessorKey: 'fpRegId',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Register ID" />
      ),
      cell: ({ row }) => <div className="w-20">{row.getValue('fpRegId')}</div>,
      enableSorting: false,
      enableHiding: false,
    },

    {
      accessorKey: 'fpProvidedDate',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Provided Date" />
      ),
      cell: ({ row }) => {
        const anProvidedDate = row.getValue('fpProvidedDate') as Date; // Get the Date object
        const formattedDate = anProvidedDate.toLocaleDateString(); // Convert it to a string
        return (
          <div className="flex w-[6.25rem] items-center">
            <span>{formattedDate}</span>
          </div>
        );
      },
    },

    {
      accessorKey: 'patient',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Patient Name" />
      ),
      cell: ({ row }) => {
        const patientName = row.getValue('patient') as { regName: string };
        return (
          <div className="flex w-[6.25rem] items-center">
            <span>{`${patientName?.regName} `}</span>
          </div>
        );
      },
    },
    {
      accessorKey: 'patient.regAge',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Age" />
      ),
      cell: ({ row }) => {
        const patient = row.getValue('patient') as {
          regAge: string;
          regDate: string;
          regAgeUnit: string;
        };
        const age = calculateAge({
          regDate: patient?.regDate,
          regAge: patient?.regAge,
          regAgeUnit: patient?.regAgeUnit,
          isGetUnit: false,
          withUnit: true,
          providedDate: row.original.fpProvidedDate,
        });
        return (
          <div className="flex w-[6.25rem] items-center">
            <span>{age}</span>
          </div>
        );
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
      accessorKey: 'clinic',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Clinic" />
      ),
      cell: ({ row }) => {
        const clinicName = row.getValue('clinic') as { clnName: string };
        return (
          <div className="flex w-[6.25rem] items-center">
            <span>{`${clinicName?.clnName} `}</span>
          </div>
        );
      },
    },
    // {
    //   accessorKey: 'organization',
    //   header: ({ column }) => (
    //     <DataTableColumnHeader column={column} title="Organization" />
    //   ),
    //   cell: ({ row }) => {
    //     const org = row.getValue('organization') as { orgShortName: string };
    //     return (
    //       <div className="flex w-[6.25rem] items-center">
    //         <span>{`${org?.orgShortName} `}</span>
    //       </div>
    //     );
    //   },
    // },
    // {
    //   accessorKey: 'fpType',
    //   header: ({ column }) => (
    //     <DataTableColumnHeader column={column} title="Type" />
    //   ),
    //   cell: ({ row }) => {
    //     const anTypeValue = row.getValue('fpType');
    //     const anTypeLabel =
    //       yesNoOptions.find((option: any) => option.value === anTypeValue)
    //         ?.label || 'Unknown';
    //     return (
    //       <div className="flex w-[6.25rem] items-center">
    //         <span className="capitalize">{anTypeLabel}</span>
    //       </div>
    //     );
    //   },
    //   filterFn: (row, id, value) => {
    //     return Array.isArray(value) && value.includes(row.getValue(id));
    //   },
    // },
    {
      accessorKey: 'fpInsert',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Inserted At" />
      ),
      cell: ({ row }) => {
        const anInsert = row.getValue('fpInsert') as Date;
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
        const [showUpdateFpSheet, setShowUpdateFpSheet] = React.useState(false);
        const [showDeleteFpDialog, setShowDeleteFpDialog] =
          React.useState(false);

        return (
          <>
            {/* <UpdateFpSheet
              open={showUpdateFpSheet}
              onOpenChange={setShowUpdateFpSheet}
              fp={row.original}
            /> */}
            <DeleteFpsDialog
              open={showDeleteFpDialog}
              onOpenChange={setShowDeleteFpDialog}
              fps={[row.original]}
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
                    href={'/fps/' + row.original.fpRegId}
                  >
                    View
                  </Link>
                </DropdownMenuItem> */}
                <DropdownMenuItem>
                  <Link
                    className="w-full"
                    // href={'/fps/' + row.original.fpRegId + '/edit'}
                    href={'/fps/' + row.original.id + '/edit'}
                  >
                    Edit
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => setShowDeleteFpDialog(true)}>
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
