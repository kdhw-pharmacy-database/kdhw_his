'use client';

import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { PlusIcon, ReloadIcon } from '@radix-ui/react-icons';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { useMediaQuery } from '@/hooks/use-media-query';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { createProjectSchema, CreateProjectSchema } from '../_lib/validations';
import { createProject, updateProject } from '../_lib/actions';
import { CreateProjectForm } from './create-project-form';
import { Project } from '@/types';
interface UpdateProjectSheetProps
  extends React.ComponentPropsWithRef<typeof Sheet> {
  project: Project;
}

export function UpdateProjectSheet({
  project,
  ...props
}: UpdateProjectSheetProps) {
  const [open, setOpen] = React.useState(false);
  const [isUpdatePending, startUpdateTransition] = React.useTransition();
  const isDesktop = useMediaQuery('(min-width: 640px)');

  const form = useForm<CreateProjectSchema>({
    resolver: zodResolver(createProjectSchema),
  });
  function onSubmit(input: CreateProjectSchema) {
    startUpdateTransition(async () => {
      const { error } = await updateProject({
        id: project.projectId,
        ...input,
      });

      if (error) {
        toast.error(error);
        return;
      }

      form.reset();
      props.onOpenChange?.(false);
      toast.success('Project updated');
    });
  }

  if (isDesktop)
    return (
      <Sheet {...props}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Update project</SheetTitle>
            <SheetDescription>
              Fill in the details below to update a new project.
            </SheetDescription>
          </SheetHeader>
          <CreateProjectForm form={form} onSubmit={onSubmit} editData={project}>
            <SheetFooter className="gap-2 pt-2 sm:space-x-0">
              <SheetClose asChild>
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </SheetClose>
              <Button disabled={isUpdatePending}>
                {isUpdatePending && (
                  <ReloadIcon
                    className="mr-2 size-4 animate-spin"
                    aria-hidden="true"
                  />
                )}
                Create
              </Button>
            </SheetFooter>
          </CreateProjectForm>
        </SheetContent>
      </Sheet>
    );

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      {/* <DrawerTrigger asChild>
        <Button variant="outline" size="sm">
          <PlusIcon className="mr-2 size-4" aria-hidden="true" />
          New project
        </Button>
      </DrawerTrigger> */}

      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Create project</DrawerTitle>
          <DrawerDescription>
            Fill in the details below to create a new project.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter className="gap-2 sm:space-x-0">
          <DrawerClose asChild>
            <Button variant="outline">Cancel</Button>
          </DrawerClose>
          {/* <Button disabled={isUpdatePending}>
            {isUpdatePending && (
              <ReloadIcon
                className="mr-2 size-4 animate-spin"
                aria-hidden="true"
              />
            )}
            Create
          </Button> */}
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
