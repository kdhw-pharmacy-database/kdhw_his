'use client';

import { DownloadIcon } from '@radix-ui/react-icons';
import { type Table } from '@tanstack/react-table';

import { exportTableToCSV } from '@/lib/export';
import { Button } from '@/components/ui/button';
import { Project } from '@/types';
import { DeleteProjectsDialog } from './delete-project-dialog';
import { CreateProjectDialog } from './create-project-dialog';
// import { Project } from '@/types/types-projects';
// import { DeleteProjectsDialog } from './delete-project-dialog';

// import { CreateProjectDialog } from './create-project-dialog';

interface ProjectsTableToolbarActionsProps {
  table: Table<Project>;
}

export function ProjectsTableToolbarActions({
  table,
}: ProjectsTableToolbarActionsProps) {
  return (
    <div className="flex items-center gap-2">
      {table.getFilteredSelectedRowModel().rows.length > 0 ? (
        <DeleteProjectsDialog
          projects={table
            .getFilteredSelectedRowModel()
            .rows.map((row) => row.original)}
          onSuccess={() => table.toggleAllRowsSelected(false)}
        />
      ) : null}
      <CreateProjectDialog />
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          exportTableToCSV(table, {
            filename: 'projects',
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
