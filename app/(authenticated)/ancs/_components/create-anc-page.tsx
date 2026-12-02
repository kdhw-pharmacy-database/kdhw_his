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

import { CreateAncForm } from './create-anc-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Link from 'next/link';

import { createAncSchema, CreateAncSchema } from '../_lib/validations';
import { createAnc, updateAnc } from '../_lib/actions';
import { useRouter } from 'next/navigation';

export function CreateAncCard({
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

  let eduSelect = [];
  if (editData) {
    for (let i = 1; i <= 8; i++) {
      const row = 'anHe' + i;
      if (editData?.[row] === 1) {
        eduSelect.push(`${i}`);
      }
    }
  }

  const form = useForm<CreateAncSchema>({
    resolver: zodResolver(createAncSchema),
    defaultValues: {
      anRegId: editData?.anRegId ?? '',
      anProvidedDate: editData?.anProvidedDate ?? '',
      anTsp: editData?.anTsp ?? '',
      anPlace: editData?.anPlace ?? '',
      anVillage: editData?.anVillage ?? '',
      anOtherVillage: editData?.anOtherVillage ?? '',
      anLate: editData?.anLate ?? 0,
      anProviderName: editData?.anProviderName ?? '',
      anProviderPosition: editData?.anProviderPosition ?? '',
      anG: editData?.anG ?? '',
      anP: editData?.anP ?? '',
      anA: editData?.anA ?? '',
      anWt: editData?.anWt ?? '',
      anHt: editData?.anHt ?? '',
      anMuac: editData?.anMuac ?? '',
      anBp: editData?.anBp ?? '',
      anTemp: editData?.anTemp ?? '',
      anGp: editData?.anGp ?? '',
      anEdema: editData?.anEdema ?? '',
      anOther: editData?.anOther ?? '',
      anFa: editData?.anFa ?? '',
      anFeSo4: editData?.anFeSo4 ?? '',
      anFc: editData?.anFc ?? '',
      anB1: editData?.anB1 ?? null,
      anDeworm1: editData?.anDeworm1 ?? '',
      anTt1: editData?.anTt1 ?? '',
      anTt2: editData?.anTt2 ?? '',
      anCdk: editData?.anCdk ?? '',
      anNbk: editData?.anNbk ?? '',
      anIndirectDx: editData?.anIndirectDx ?? '',
      anIndirectTx: editData?.anIndirectTx ?? '',
      anHe1: editData?.anHe1 ?? '',
      anHe2: editData?.anHe2 ?? '',
      anHe3: editData?.anHe3 ?? '',
      anHe4: editData?.anHe4 ?? '',
      anHe5: editData?.anHe5 ?? '',
      anHe6: editData?.anHe6 ?? '',
      anHe7: editData?.anHe7 ?? '',
      anHe8: editData?.anHe8 ?? '',
      anOutcome: editData?.anOutcome ?? '',
      anRefTo: editData?.anRefTo ?? '',
      anRefToOther: editData?.anRefToOther ?? '',
      anRefReason: editData?.anRefReason ?? '',
      anDeathReason: editData?.anDeathReason ?? '',
      anVisit: editData?.anVisit ?? '',
      anFirstPreg: editData?.anFirstPreg ?? '',
      anHygKit: editData?.anHygKit ?? '',
      anB1Unit: editData?.anB1Unit ?? '',
      anAge: editData?.anAge ?? '',
      anAgeUnit: editData?.anAgeUnit ?? '',
      anTempUnit: editData?.anTempUnit ?? '',
      anDeworm2: editData?.anDeworm2 ?? '',
      anClnId: editData?.anClnId ?? '',
      anIdp: editData?.anIdp ?? '',
      anDsee: editData?.anDsee ?? '',
      anDhear: editData?.anDhear ?? '',
      anDwalk: editData?.anDwalk ?? '',
      anDrembr: editData?.anDrembr ?? '',
      anDwash: editData?.anDwash ?? '',
      anDcommu: editData?.anDcommu ?? '',
      anDisability: editData?.anDisability ?? '',
      anFaFeSo4: editData?.anFaFeSo4 ?? '',
      anLab: editData?.anLab ?? 0,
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
  function onSubmit(input: CreateAncSchema) {
    startCreateTransition(async () => {
      if (!isEdit) {
        const { error } = await createAnc(input);
        if (error) {
          toast.error(error.toString());
          return;
        }
        form.reset();
        toast.success('ANC created');
      }
      if (isEdit) {
        startCreateTransition(async () => {
          const { error } = await updateAnc({
            id: editData?.id ?? 0,
            labId: editData?.labId ?? editData.id,
            ...input,
          });

          if (error) {
            toast.error(error);
            return;
          }

          // form.reset();
          toast.success('ANC updated');
          router.push('/ancs');
        });
      }
    });
  }

  if (isDesktop)
    return (
      <Card>
        <CardContent>
          <CardHeader className="px-0">
            <CardTitle>{isEdit ? 'Update ANC' : ' Create ANC'}</CardTitle>
            <CardDescription>
              Fill in the details below to {isEdit ? ' update' : ' create'} a
              ANC.
            </CardDescription>
          </CardHeader>
          <CreateAncForm
            form={form}
            onSubmit={onSubmit}
            patientProp={editData?.patient}
            eduProp={eduSelect}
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
          </CreateAncForm>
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
          <DrawerTitle>{isEdit ? 'Update Anc' : ' Create Anc'}</DrawerTitle>
          <DrawerDescription>
            Fill in the details below to {isEdit ? ' update ' : ' create'} a
            Anc.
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
