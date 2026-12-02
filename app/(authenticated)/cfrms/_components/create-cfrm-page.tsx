'use client';

import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Pencil2Icon, PlusIcon, ReloadIcon } from '@radix-ui/react-icons';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { useMediaQuery } from '@/hooks/use-media-query';
import { Button } from '@/components/ui/button';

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

import { CreateCfrmForm } from './create-cfrm-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Link from 'next/link';

import { createCfrmSchema, CreateCfrmSchema } from '../_lib/validations';
import { createCfrm, updateCfrm } from '../_lib/actions';

export function CreateCfrmCard({
  isEdit = false,
  editData = undefined,
}: {
  openCard?: boolean;
  isEdit?: boolean;
  editData?: any;
}) {
  const [open, setOpen] = React.useState(false);
  const [isCreatePending, startCreateTransition] = React.useTransition();
  const isDesktop = useMediaQuery('(min-width: 640px)');

  const form = useForm<CreateCfrmSchema>({
    resolver: zodResolver(createCfrmSchema),
    defaultValues: {
      cfrmRegCode: editData?.cfrmRegCode ?? '',
      cfrmFbPerson: editData?.cfrmFbPerson ?? '',
      cfrmFbPersonOther: editData?.cfrmFbPersonOther ?? '',
      cfrmFbDate: editData?.cfrmFbDate ?? new Date(),
      cfrmFbSex: editData?.cfrmFbSex ?? '',
      cfrmFbAge: editData?.cfrmFbAge ?? '',
      // cfrmFbAgeUnit: editData?.cfrmFbAgeUnit ?? '',
      cfrmFbVillage: editData?.cfrmFbVillage ?? '',
      cfrmFbTsp: editData?.cfrmFbTsp ?? '',
      cfrmFbDiv: editData?.cfrmFbDiv ?? '',
      cfrmFbSatify1: editData?.cfrmFbSatify1 ?? '',
      cfrmFbSatify2: editData?.cfrmFbSatify2 ?? '',
      cfrmFbSatify3: editData?.cfrmFbSatify3 ?? '',
      cfrmFbSatifyDetail: editData?.cfrmFbSatifyDetail ?? '',
      cfrmFbDsee: editData?.cfrmFbDsee ?? '',
      cfrmFbDhear: editData?.cfrmFbDhear ?? '',
      cfrmFbDwalk: editData?.cfrmFbDwalk ?? '',
      cfrmFbDcommu: editData?.cfrmFbDcommu ?? '',
      cfrmFbDrembr: editData?.cfrmFbDrembr ?? '',
      cfrmFbDwash: editData?.cfrmFbDwash ?? '',
      cfrmFbPersonCat1: editData?.cfrmFbPersonCat1 ?? '',
      cfrmFbPersonCat2: editData?.cfrmFbPersonCat2 ?? '',
      cfrmFbPersonCat2Other: editData?.cfrmFbPersonCat2Other ?? '',
      cfrmFbPersonCat2Name: editData?.cfrmFbPersonCat2Name ?? '',
      cfrmFbPersonCat2Contact: editData?.cfrmFbPersonCat2Contact ?? '',
      cfrmFbOpenerName: editData?.cfrmFbOpenerName ?? '',
      cfrmFbOpenerPosition: editData?.cfrmFbOpenerPosition ?? '',
      cfrmFbOpenerTsp: editData?.cfrmFbOpenerTsp ?? '',
      cfrmFbOpenerDiv: editData?.cfrmFbOpenerDiv ?? '',
      cfrmFbProject: editData?.cfrmFbProject ?? '',
      cfrmFbOpenerDate: editData?.cfrmFbOpenerDate ?? new Date(),
      cfrmFbReslAct: editData?.cfrmFbReslAct ?? '',
      cfrmFbReslPerson: editData?.cfrmFbReslPerson ?? '',
      cfrmFbRespMeth: editData?.cfrmFbRespMeth ?? '',
      cfrmFbRespMethO: editData?.cfrmFbRespMethO ?? '',
      cfrmFbComplaint: editData?.cfrmFbComplaint ?? '',
      cfrmFbComplainOther: editData?.cfrmFbComplainOther ?? '',
      cfrmFbRecPerson: editData?.cfrmFbRecPerson ?? '',
      // cfrmFbUsrLogin: editData?.cfrmFbUsrLogin ?? '',
      // cfrmFbInsert: editData?.cfrmFbInsert ?? '',
      // cfrmFbUpdate: editData?.cfrmFbUpdate ?? '',
      // cfrmFbStatus: editData?.cfrmFbStatus ?? '',
      // cfrmFbSysnc: editData?.cfrmFbSysnc ?? '',
      cfrmFbType1: editData?.cfrmFbType1 ?? '',
      cfrmFbType2: editData?.cfrmFbType2 ?? '',
      cfrmFbType3: editData?.cfrmFbType3 ?? '',
      cfrmFbType3Other: editData?.cfrmFbType3Other ?? '',
      cfrmFbActDate: editData?.cfrmFbActDate ?? new Date(),
      cfrmFbReslDate: editData?.cfrmFbReslDate ?? new Date(),
      cfrmFbOrg: editData?.cfrmFbOrg ?? '',
      cfrmFbComplaintPending: editData?.cfrmFbComplaintPending ?? '',
      cfrmFbPorg: editData?.cfrmFbPorg ?? '',
    },
  });
  function onSubmit(input: CreateCfrmSchema) {
    startCreateTransition(async () => {
      if (!isEdit) {
        const { error } = await createCfrm(input);
        if (error) {
          toast.error(error);
          return;
        }
        form.reset();
        toast.success('CFRM created');
      }
      if (isEdit) {
        startCreateTransition(async () => {
          const { error } = await updateCfrm({
            id: editData?.id ?? 0,
            labId: editData?.labId ?? editData.id,
            ...input,
          });

          if (error) {
            toast.error(error);
            return;
          }

          // form.reset();
          toast.success('CFRM updated');
        });
      }
    });
  }

  if (isDesktop)
    return (
      <Card>
        <CardContent>
          <CardHeader className="px-0">
            <CardTitle>{isEdit ? 'အကြံပြုပေးစာ' : ' အကြံပြုပေးစာ'}</CardTitle>
            <CardDescription>စီမံချက်၀န်ဆောင်မှုရယူသူများအတွက်</CardDescription>
          </CardHeader>
          <CreateCfrmForm form={form} onSubmit={onSubmit}>
            <CardFooter className="flex-row-reverse gap-2 p-0 pt-2 sm:space-x-0">
              <Button disabled={isCreatePending}>
                {isCreatePending && (
                  <ReloadIcon
                    className="mr-2 size-4 animate-spin"
                    aria-hidden="true"
                  />
                )}
                {isEdit ? 'Update' : 'Save'}
              </Button>
              {/* <Button
                onClick={(e) => {
                  e.preventDefault();
                  form.reset();
                }}
                type="button"
                variant="outline"
              >
                Reset
              </Button> */}
              <Link href="/">
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </Link>
            </CardFooter>
          </CreateCfrmForm>
        </CardContent>
      </Card>
    );

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      {/* <DrawerTrigger asChild>
        <Button variant="ghost" size="sm">
          <Pencil2Icon className="mr-2 size-4" aria-hidden="true" />
        </Button>
      </DrawerTrigger> */}

      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{isEdit ? 'Update Cfrm' : ' Create Cfrm'}</DrawerTitle>
          <DrawerDescription>
            Fill in the details below to {isEdit ? ' update ' : ' create'} a
            Cfrm.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter className="gap-2 sm:space-x-0">
          <DrawerClose asChild>
            <Button variant="outline">Cancel</Button>
          </DrawerClose>
          <Button disabled={isCreatePending}>
            {isCreatePending && (
              <ReloadIcon
                className="mr-2 size-4 animate-spin"
                aria-hidden="true"
              />
            )}
            {isEdit ? 'Update' : 'Save'}
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
