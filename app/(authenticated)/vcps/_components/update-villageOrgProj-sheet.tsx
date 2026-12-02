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
import {
  createVillageOrgProjSchema,
  CreateVillageOrgProjSchema,
} from '../_lib/validations';
import { createVillageOrgProj, updateVillageOrgProj } from '../_lib/actions';
// import { CreateVillageOrgProjForm } from './create-VillageOrgProj-form';
import { VillageOrgProj } from '@/types';
import { CreateVillageOrgProjForm } from './create-villageOrgProj-form';
interface UpdateVillageOrgProjSheetProps
  extends React.ComponentPropsWithRef<typeof Sheet> {
  VillageOrgProj: VillageOrgProj;
}

export function UpdateVillageOrgProjSheet({
  VillageOrgProj,
  ...props
}: UpdateVillageOrgProjSheetProps) {
  const [open, setOpen] = React.useState(false);
  const [isUpdatePending, startUpdateTransition] = React.useTransition();
  const isDesktop = useMediaQuery('(min-width: 640px)');

  const form = useForm<CreateVillageOrgProjSchema>({
    resolver: zodResolver(createVillageOrgProjSchema),
  });
  function onSubmit(input: CreateVillageOrgProjSchema) {
    startUpdateTransition(async () => {
      const { error } = await updateVillageOrgProj({
        id: VillageOrgProj.id,
        ...input,
      });

      if (error) {
        toast.error(error);
        return;
      }

      form.reset();
      props.onOpenChange?.(false);
      toast.success('VillageOrgProj updated');
    });
  }

  if (isDesktop)
    return (
      <Sheet {...props}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Update VillageOrgProj</SheetTitle>
            <SheetDescription>
              Fill in the details below to update a new VillageOrgProj.
            </SheetDescription>
          </SheetHeader>
          <CreateVillageOrgProjForm
            form={form}
            onSubmit={onSubmit}
            editData={VillageOrgProj}
          >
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
          </CreateVillageOrgProjForm>
        </SheetContent>
      </Sheet>
    );

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      {/* <DrawerTrigger asChild>
        <Button variant="outline" size="sm">
          <PlusIcon className="mr-2 size-4" aria-hidden="true" />
          New VillageOrgProj
        </Button>
      </DrawerTrigger> */}

      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Create VillageOrgProj</DrawerTitle>
          <DrawerDescription>
            Fill in the details below to create a new VillageOrgProj.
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
