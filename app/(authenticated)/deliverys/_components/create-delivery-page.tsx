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

import { CreateDeliveryForm } from './create-delivery-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Link from 'next/link';

import {
  createDeliverySchema,
  CreateDeliverySchema,
} from '../_lib/validations';
import { createDelivery, updateDelivery } from '../_lib/actions';
import { useRouter } from 'next/navigation';

export function CreateDeliveryCard({
  isEdit = false,
  editData = undefined,
}: {
  openCard?: boolean;
  isEdit?: boolean;
  editData?: any;
}) {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [isCreatePending, startCreateTransition] = React.useTransition();
  const isDesktop = useMediaQuery('(min-width: 640px)');

  const [isReset, setReset] = React.useState(false);

  let resuSelect = [];
  if (editData) {
    if (editData.deliResTowel === 1) {
      resuSelect.push('Drying with towel');
    }
    if (editData.deliResMask === 1) {
      resuSelect.push('Bag and Mask');
    }
    if (editData.deliResSuction === 1) {
      resuSelect.push('Suction');
    }
    if (editData.deliResCompression === 1) {
      resuSelect.push('Chest Compression');
    }
    if (editData.deliResStimulation === 1) {
      resuSelect.push('Stimulation');
    }
  }

  const form = useForm<CreateDeliverySchema>({
    resolver: zodResolver(createDeliverySchema),
    defaultValues: {
      deliRegId: editData?.deliRegId ?? '',
      deliProvidedDate: editData?.deliProvidedDate ?? '',
      deliDonor: editData?.deliDonor ?? '',
      deliOrg: 'CPI-05',
      deliProject: editData?.deliProject ?? '',
      deliTsp: editData?.deliTsp ?? '',
      deliVillage: editData?.deliVillage ?? '',
      deliOtherVillage: editData?.deliOtherVillage ?? '',
      deliLate: editData?.deliLate ?? 0,
      deliProviderName: editData?.deliProviderName ?? '',
      deliProviderPosition: editData?.deliProviderPosition ?? '',
      deliUsrLogin: editData?.deliUsrLogin ?? '',
      deliDefectOther: editData?.deliDefectOther ?? '',
      deliMComplication: editData?.deliMComplication ?? '',
      deliMProcedure: editData?.deliMProcedure ?? '',
      deliMTx: editData?.deliMTx ?? '',
      deliMRefReason: editData?.deliMRefReason ?? '',
      deliMDeathReason: editData?.deliMDeathReason ?? '',
      deliBRefReason: editData?.deliBRefReason ?? '',
      deliBDeathReason: editData?.deliBDeathReason ?? '',
      deliAge: editData?.deliAge ?? '',
      deliType: editData?.deliType ?? '',
      deliPlace: editData?.deliPlace ?? '',
      deliDeliType: editData?.deliDeliType ?? '',
      deliGp: editData?.deliGp ?? '',
      deliG: editData?.deliG ?? '',
      deliP: editData?.deliP ?? '',
      deliA: editData?.deliA ?? '',
      deliEpi: editData?.deliEpi ?? '',
      deliDefect: editData?.deliDefect ?? '',
      deliPN6: editData?.deliPN6 ?? '',
      deliLab: editData?.deliLab ?? 0,
      deliMOutcome: editData?.deliMOutcome ?? '',
      deliMRefTo: editData?.deliMRefTo ?? '',
      deliBOutcome: editData?.deliBOutcome ?? '',
      deliBDeliOutcome: editData?.deliBDeliOutcome ?? '',
      deliBSex1: editData?.deliBSex1 ?? '',
      deliBApgar1: editData?.deliBApgar1 ?? '',
      deliResTowel: editData?.deliResTowel ?? '',
      deliResMask: editData?.deliResMask ?? '',
      deliResSuction: editData?.deliResSuction ?? '',
      deliResCompression: editData?.deliResCompression ?? '',
      deliResStimulation: editData?.deliResStimulation ?? '',
      deliBCCut1: editData?.deliBCCut1 ?? '',
      deliBBF1: editData?.deliBBF1 ?? '',
      deliBRefTo: editData?.deliBRefTo ?? '',
      deliBWT1: editData?.deliBWT1 ?? '',
      deliAnSelfRep: editData?.deliAnSelfRep ?? '',
      deliPOFDelivery: editData?.deliPOFDelivery ?? '',
      deliTemp: editData?.deliTemp ?? '',
      deliPR: editData?.deliPR ?? '',
      deliBP: editData?.deliBP ?? '',
      deliBSex2: editData?.deliBSex2 ?? '',
      deliBWT2: editData?.deliBWT2 ?? '',
      deliBBF2: editData?.deliBBF2 ?? '',
      deliBBF3: editData?.deliBBF3 ?? '',
      deliAgeUnit: editData?.deliAgeUnit ?? '',
      deliTempUnit: editData?.deliTempUnit ?? '',
      deliClnId: editData?.deliClnId ?? '',
      deliBApgar2: editData?.deliBApgar2 ?? '',
      deliBApgar3: editData?.deliBApgar3 ?? '',
      deliBSex3: editData?.deliBSex3 ?? '',
      deliBWT3: editData?.deliBWT3 ?? '',
      deliBCCut2: editData?.deliBCCut2 ?? '',
      deliBCCut3: editData?.deliBCCut3 ?? '',
      // deliAdmissionDate: editData?.deliAdmissionDate ?? '',
      deliInsert: new Date(),
      deliUpdate: new Date(),
      deliStatus: editData?.deliStatus ?? '',
      deliSync: editData?.deliSync ?? '',
      deliRemark: editData?.deliRemark ?? '',
      deliTime: editData?.deliTime ?? '',
      deliMigrant: editData?.deliMigrant ?? '',
      deliIDP: editData?.deliIDP ?? '',
      deliDSee: editData?.deliDSee ?? '',
      deliDHear: editData?.deliDHear ?? '',
      deliDWalk: editData?.deliDWalk ?? '',
      deliDRembr: editData?.deliDRembr ?? '',
      deliDWash: editData?.deliDWash ?? '',
      deliDCommu: editData?.deliDCommu ?? '',
      deliDisability: editData?.deliDisability ?? '',

      labRdt: editData?.labRdt ?? '',
      labMicroscopic: editData?.labMicroscopic ?? '',
      labHb: editData?.labHb ?? '',
      labBg: editData?.labBg ?? '',
      labRh: editData?.labRh ?? '',
      labUcg: editData?.labUcg ?? '',
      labUSugar: editData?.labUSugar ?? '',
      labUProtein: editData?.labUProtein ?? '',
      labGono: editData?.labGono ?? '',
      labTricho: editData?.labTricho ?? '',
      labCandida: editData?.labCandida ?? '',
      labRpr: editData?.labRpr ?? '',
      labTpha: editData?.labTpha ?? '',
      labVdrl: editData?.labVdrl ?? '',
      labHiv: editData?.labHiv ?? '',
      labHbv: editData?.labHbv ?? '',
      labHcv: editData?.labHcv ?? '',
      labSsource: editData?.labSsource ?? '',
      labOther: editData?.labOther ?? '',
      labRbs: editData?.labRbs ?? '',
    },
  });
  function onSubmit(input: CreateDeliverySchema) {
    ////console.log('on sumit delivery : ', input);

    startCreateTransition(async () => {
      if (!isEdit) {
        const { error } = await createDelivery(input);
        if (error) {
          toast.error(error);
          return;
        }
        form.reset();
        toast.success('Delivery created');
      }
      if (isEdit) {
        startCreateTransition(async () => {
          const { error } = await updateDelivery({
            id: editData?.id ?? 0,
            labId: editData?.labId ?? editData.id,
            ...input,
          });

          if (error) {
            toast.error(error);
            return;
          }

          // form.reset();
          toast.success('Delivery updated');
          router.push('/delis');
        });
      }
    });
  }

  if (isDesktop)
    return (
      <Card>
        <CardContent>
          <CardHeader className="px-0">
            <CardTitle>
              {isEdit ? 'Update Delivery' : ' Create Delivery'}
            </CardTitle>
            <CardDescription>
              Fill in the details below to {isEdit ? ' update' : ' create'} a
              Delivery.
            </CardDescription>
          </CardHeader>
          <CreateDeliveryForm
            form={form}
            onSubmit={onSubmit}
            patientProp={editData?.patient}
            resuProp={resuSelect}
          >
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
          </CreateDeliveryForm>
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
          <DrawerTitle>
            {isEdit ? 'Update Delivery' : ' Create Delivery'}
          </DrawerTitle>
          <DrawerDescription>
            Fill in the details below to {isEdit ? ' update ' : ' create'} a
            Delivery.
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
