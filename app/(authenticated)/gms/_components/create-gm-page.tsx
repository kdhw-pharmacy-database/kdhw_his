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

import { CreateGmForm } from './create-gm-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Link from 'next/link';

import { createGmSchema, CreateGmSchema } from '../_lib/validations';
import { createGm, updateGm } from '../_lib/actions';
import { useRouter } from 'next/navigation';

export function CreateGmCard({
  isEdit = false,
  editData = undefined,
  gmDx = [],
  imciDx = [],
}: {
  openCard?: boolean;
  isEdit?: boolean;
  editData?: any;
  gmDx?: any;
  imciDx?: any;
}) {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [isCreatePending, startCreateTransition] = React.useTransition();
  const isDesktop = useMediaQuery('(min-width: 640px)');
  let diagnosisSelect = [];

  if (editData) {
    //diagnosis
    if (editData?.gmDx1) {
      diagnosisSelect.push(editData?.gmDx1);
    }
    if (editData?.gmDx2) {
      diagnosisSelect.push(editData?.gmDx2);
    }
    if (editData?.gmDx3) {
      diagnosisSelect.push(editData?.gmDx3);
    }
  }
  const form = useForm<CreateGmSchema>({
    resolver: zodResolver(createGmSchema),
    defaultValues: {
      // id:editData?.id?? '',
      gmRegId: editData?.gmRegId ?? '',
      gmAge: editData?.gmAge ?? '',
      gmProvidedDate: editData?.gmProvidedDate ?? '',
      gmType: editData?.gmType ?? '',
      gmDonor: editData?.gmDonor ?? '',
      gmOrg: editData?.gmOrg ?? '',
      gmProject: editData?.gmProject ?? '',
      gmTsp: editData?.gmTsp ?? '',
      gmPlace: editData?.gmPlace ?? '',
      gmVillage: editData?.gmVillage ?? '',
      gmOtherVillage: editData?.gmOtherVillage ?? '',
      gmLate: editData?.gmLate ?? 0,
      gmProviderName: editData?.gmProviderName ?? '',
      gmProviderPosition: editData?.gmProviderPosition ?? '',
      // gmUsrLogin: editData?.gmUsrLogin ?? '',
      gmWt: editData?.gmWt ?? '',
      gmHt: editData?.gmHt ?? '',
      gmBp: editData?.gmBp ?? '',
      gmPr: editData?.gmPr ?? '',
      gmRr: editData?.gmRr ?? '',
      gmTemp: editData?.gmTemp ?? '',
      gmP: editData?.gmP ?? '',
      gmA: editData?.gmA ?? '',
      gmHe: editData?.gmHe ?? '',
      gmGmType: editData?.gmGmType ?? 1,
      gmPreg: editData?.gmPreg ?? '',
      gmLab: editData?.gmLab ?? '',
      gmOtherDx: editData?.gmOtherDx ?? '',
      gmDx1: editData?.gmDx1 ?? null,
      gmDx2: editData?.gmDx2 ?? null,
      gmDx3: editData?.gmDx3 ?? null,
      gmComplaint: editData?.gmComplaint ?? '',
      gmProcedure: editData?.gmProcedure ?? '',
      gmTx: editData?.gmTx ?? '',
      gmOutcome: editData?.gmOutcome ?? '',
      gmRefTo: editData?.gmRefTo ?? '',
      gmRefToOther: editData?.gmRefToOther ?? '',
      gmRefReason: editData?.gmRefReason ?? '',
      gmDeathReason: editData?.gmDeathReason ?? '',
      gmAgeUnit: editData?.gmAgeUnit ?? '',
      // gmSs: editData?.gmSs ?? '',
      // gmPe: editData?.gmPe ?? '',
      gmTempUnit: editData?.gmTempUnit ?? '',
      // gmHepb: editData?.gmHepb ?? '',
      gmClnId: editData?.gmClnId ?? '',
      // gmInsert: editData?.gmInsert ?? '',
      // gmUpdate: editData?.gmUpdate ?? '',
      // gmStatus: editData?.gmStatus ?? '',
      // gmSync: editData?.gmSync ?? '',
      gmRemark: editData?.gmRemark ?? '',
      gmMuac: editData?.gmMuac ?? '',
      gmZScore: editData?.gmZScore ?? '',
      // gmDxStatus: editData?.gmDxStatus ?? '',
      // gmMigrant: editData?.gmMigrant ?? '',
      gmIdp: editData?.gmIdp ?? '',
      gmDSee: editData?.gmDSee ?? '',
      gmDHear: editData?.gmDHear ?? '',
      gmDWalk: editData?.gmDWalk ?? '',
      gmDRembr: editData?.gmDRembr ?? '',
      gmDWash: editData?.gmDWash ?? '',
      gmDCommu: editData?.gmDCommu ?? '',
      // gmLacMother: editData?.gmLacMother ?? '',
      gmDisability: editData?.gmDisability ?? '',
      gmDiarrhoea: editData?.gmDiarrhoea ?? '',
      gmPneumonia: editData?.gmPneumonia ?? '',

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
  function onSubmit(input: CreateGmSchema) {
    if (
      input.gmDx1 === 0 ||
      input.gmDx1 === null ||
      input.gmDx1 === undefined
    ) {
      toast.error('Pleas Select Diagnosis.');
      return null;
    } else {
      startCreateTransition(async () => {
        if (!isEdit) {
          const { error } = await createGm(input);
          if (error) {
            toast.error(error);
            return;
          }
          form.reset();
          toast.success('GM created');
        }
        if (isEdit) {
          startCreateTransition(async () => {
            const { error } = await updateGm({
              id: editData?.id ?? 0,
              labId: editData?.labId ?? editData.id,
              ...input,
            });

            if (error) {
              toast.error(error);
              return;
            }

            // form.reset();
            toast.success('GM updated');
            router.push('/gms');
          });
        }
      });
    }
  }

  if (isDesktop)
    return (
      <Card>
        <CardContent>
          <CardHeader className="px-0">
            <CardTitle>{isEdit ? 'Update GM' : ' Create GM'}</CardTitle>
            <CardDescription>
              Fill in the details below to {isEdit ? ' update' : ' create'} a
              GM.
            </CardDescription>
          </CardHeader>
          <CreateGmForm
            form={form}
            onSubmit={onSubmit}
            patientProp={editData?.patient}
            diagnosisProp={diagnosisSelect}
            gmDxOptions={gmDx}
            imciDxOptions={imciDx}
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
              <Button
                onClick={(e) => {
                  e.preventDefault();
                  form.reset();
                }}
                type="button"
                variant="outline"
              >
                Reset
              </Button>
              <Link href="/">
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </Link>
            </CardFooter>
          </CreateGmForm>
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
          <DrawerTitle>{isEdit ? 'Update Gm' : ' Create Gm'}</DrawerTitle>
          <DrawerDescription>
            Fill in the details below to {isEdit ? ' update ' : ' create'} a Gm.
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
