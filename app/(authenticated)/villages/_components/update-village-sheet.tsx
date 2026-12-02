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
import { createVillageSchema, CreateVillageSchema } from '../_lib/validations';
import { createVillage, updateVillage } from '../_lib/actions';
import { CreateVillageForm } from './create-village-form';
import { Village } from '@/types';
interface UpdateVillageSheetProps
  extends React.ComponentPropsWithRef<typeof Sheet> {
  village: Village;
}

export function UpdateVillageSheet({
  village,
  ...props
}: UpdateVillageSheetProps) {
  const [open, setOpen] = React.useState(false);
  const [isUpdatePending, startUpdateTransition] = React.useTransition();
  const isDesktop = useMediaQuery('(min-width: 640px)');

  const form = useForm<CreateVillageSchema>({
    resolver: zodResolver(createVillageSchema),
  });
  function onSubmit(input: CreateVillageSchema) {
    startUpdateTransition(async () => {
      const { error } = await updateVillage({
        id: village.id,
        ...input,
      });

      if (error) {
        toast.error(error);
        return;
      }

      form.reset();
      props.onOpenChange?.(false);
      toast.success('Village updated');
    });
  }

  if (isDesktop)
    return (
      <Sheet {...props}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Update village</SheetTitle>
            <SheetDescription>
              Fill in the details below to update a new village.
            </SheetDescription>
          </SheetHeader>
          <CreateVillageForm form={form} onSubmit={onSubmit} editData={village}>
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
          </CreateVillageForm>
        </SheetContent>
      </Sheet>
    );

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      {/* <DrawerTrigger asChild>
        <Button variant="outline" size="sm">
          <PlusIcon className="mr-2 size-4" aria-hidden="true" />
          New village
        </Button>
      </DrawerTrigger> */}

      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Create village</DrawerTitle>
          <DrawerDescription>
            Fill in the details below to create a new village.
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
