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

import { CreateFpForm } from './create-fp-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Link from 'next/link';

import { createFpSchema, CreateFpSchema } from '../_lib/validations';
import { createFp, updateFp } from '../_lib/actions';
import { useRouter } from 'next/navigation';

export function CreateFpCard({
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

  let fpServiceSelect = [];
  if (editData) {
    if (editData?.fpCslFer === 1) {
      fpServiceSelect.push('Fertility');
    }
    if (editData?.fpCslFp === 1) {
      fpServiceSelect.push('FP');
    }
  }

  const form = useForm<CreateFpSchema>({
    resolver: zodResolver(createFpSchema),
    defaultValues: {
      fpRegId: editData?.fpRegId ?? '',
      fpProvidedDate: editData?.fpProvidedDate ?? '',
      fpType: editData?.fpType ?? '',
      fpDonor: editData?.fpDonor ?? '',
      fpOrg: editData?.fpOrg ?? '',
      fpProject: editData?.fpProject ?? '',
      fpTsp: editData?.fpTsp ?? '',
      fpPlace: editData?.fpPlace ?? '',
      fpVillage: editData?.fpVillage ?? '',
      fpOtherVillage: editData?.fpOtherVillage ?? '',
      fpLate: editData?.fpLate ?? 0,
      fpProviderName: editData?.fpProviderName ?? '',
      fpProviderPosition: editData?.fpProviderPosition ?? '',
      fpWt: editData?.fpWt ?? '',
      fpHt: editData?.fpHt ?? '',
      fpBp: editData?.fpBp ?? '',
      fpPr: editData?.fpPr ?? '',
      fpRr: editData?.fpRr ?? '',
      fpTemp: editData?.fpTemp ?? '',
      // fpFirstMens: editData?.fpFirstMens ?? '',
      // fpMarriage: editData?.fpMarriage ?? '',
      // fpYoungestChild: editData?.fpYoungestChild ?? '',
      // fpYoungestChildUnit: editData?.fpYoungestChildUnit ?? '',
      fpP: editData?.fpP ?? '',
      fpA: editData?.fpA ?? '',
      fpReason: editData?.fpReason ?? '',
      // fpMensCycle: editData?.fpMensCycle ?? '',
      // fpMensPain: editData?.fpMensPain ?? '',
      // fpVagBleeding: editData?.fpVagBleeding ?? '',
      // fpPreference: editData?.fpPreference ?? '',
      // fpLmp: editData?.fpLmp ?? '',
      fpHisa: editData?.fpHisa ?? '',
      // fpSexualContact: editData?.fpSexualContact ?? '',
      // fpCurrentMethod: editData?.fpCurrentMethod ?? '',
      // fpCurrentMethodDur: editData?.fpCurrentMethodDur ?? '',
      fpCondomM: editData?.fpCondomM ?? '',
      fpCondomF: editData?.fpCondomF ?? '',
      fpDepo: editData?.fpDepo ?? '',
      fpCoc: editData?.fpCoc ?? '',
      fpPop: editData?.fpPop ?? '',
      fpEc: editData?.fpEc ?? '',
      fpImp3: editData?.fpImp3 ?? null,
      fpImp4: editData?.fpImp4 ?? null,
      fpImp5: editData?.fpImp5 ?? null,
      fpIudCu: editData?.fpIudCu ?? null,
      fpIudMulti: editData?.fpIudMulti ?? null,
      fpNa: editData?.fpNa ?? '',
      // fpFuDate: editData?.fpFuDate ?? '',
      fpRefImp: editData?.fpRefImp ?? '',
      fpRefIud: editData?.fpRefIud ?? '',
      fpRefTl: editData?.fpRefTl ?? '',
      fpRefVt: editData?.fpRefVt ?? '',
      fpCslFp: editData?.fpCslFp ?? '',
      fpCslFer: editData?.fpCslFer ?? '',
      fpCondomMbk: editData?.fpCondomMbk ?? '',
      fpCondomFbk: editData?.fpCondomFbk ?? '',
      fpEcBk: editData?.fpEcBk ?? '',
      fpOutcome: editData?.fpOutcome ?? '',
      fpRefTo: editData?.fpRefTo ?? '',
      fpDeathReason: editData?.fpDeathReason ?? '',
      fpUsrLogin: editData?.fpUsrLogin ?? '',
      fpLab: editData?.fpLab ?? 0,
      // fpInsert: editData?.fpInsert ?? '',
      fpOffMethod: editData?.fpOffMethod ?? '',
      fpRemark: editData?.fpRemark ?? '',
      fpAge: editData?.fpAge ?? '',
      fpAgeUnit: editData?.fpAgeUnit ?? '',
      fpTempUnit: editData?.fpTempUnit ?? '',
      fpClnId: editData?.fpClnId ?? '',
      fpDepoSc: editData?.fpDepoSc ?? '',
      // fpUpdate: editData?.fpUpdate ?? '',
      // fpStatus: editData?.fpStatus ?? '',
      // fpSync: editData?.fpSync ?? '',
      fpRemoval: editData?.fpRemoval ?? '',
      fpRefReason: editData?.fpRefReason ?? '',
      fpRefToOther: editData?.fpRefToOther ?? '',
      // fpImsc: editData?.fpImsc ?? '',
      // fpMigrant: editData?.fpMigrant ?? '',
      fpIdp: editData?.fpIdp ?? '',
      fpDSee: editData?.fpDSee ?? '',
      fpDHear: editData?.fpDHear ?? '',
      fpDWalk: editData?.fpDWalk ?? '',
      fpDRembr: editData?.fpDRembr ?? '',
      fpDWash: editData?.fpDWash ?? '',
      fpDCommu: editData?.fpDCommu ?? '',
      // fpPreg: editData?.fpPreg ?? '',
      // fpLacMother: editData?.fpLacMother ?? '',
      fpDisability: editData?.fpDisability ?? '',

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
  function onSubmit(input: CreateFpSchema) {
    startCreateTransition(async () => {
      if (!isEdit) {
        const { error } = await createFp(input);
        if (error) {
          toast.error(error);
          return;
        }
        form.reset();
        toast.success('FP created');
      }
      if (isEdit) {
        startCreateTransition(async () => {
          const { error } = await updateFp({
            id: editData?.id ?? 0,
            labId: editData?.labId ?? editData.id,
            ...input,
          });

          if (error) {
            toast.error(error);
            return;
          }

          // form.reset();
          toast.success('FP updated');
          router.push('/fps');
        });
      }
    });
  }

  if (isDesktop)
    return (
      <Card>
        <CardContent>
          <CardHeader className="px-0">
            <CardTitle>{isEdit ? 'Update FP' : ' Create FP'}</CardTitle>
            <CardDescription>
              Fill in the details below to {isEdit ? ' update' : ' create'} a
              FP.
            </CardDescription>
          </CardHeader>
          <CreateFpForm
            form={form}
            onSubmit={onSubmit}
            patientProp={editData?.patient}
            fpServiceProp={fpServiceSelect}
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
          </CreateFpForm>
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
          <DrawerTitle>{isEdit ? 'Update Fp' : ' Create Fp'}</DrawerTitle>
          <DrawerDescription>
            Fill in the details below to {isEdit ? ' update ' : ' create'} a Fp.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter className="gap-2 sm:space-x-0">
          <DrawerClose asChild>
            <Button variant="outline">Cfpel</Button>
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
