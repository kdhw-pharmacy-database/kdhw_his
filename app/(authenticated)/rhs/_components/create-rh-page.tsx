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

import { CreateRhForm } from './create-rh-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Link from 'next/link';

import { createRhSchema, CreateRhSchema } from '../_lib/validations';
import { createRh, updateRh } from '../_lib/actions';
import { useRouter } from 'next/navigation';

export function CreateRhCard({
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
  //
  let diagnosisSelect = [];
  let procedureSelect = [];
  let treatmentSelect = [];
  if (editData) {
    //diagnosis
    if (editData?.pnSepsis === 1) {
      diagnosisSelect.push('Pureperal Sepsis');
    }
    if (editData?.pnPph === 1) {
      diagnosisSelect.push('Post Partum Hemorrhage');
    }
    if (editData?.pnRpoc === 1) {
      diagnosisSelect.push('Incomplete Placenta');
    }
    if (editData?.pnEclampsia === 1) {
      diagnosisSelect.push('Severe Pre-Eclampsia/Eclampsia');
    }
    if (editData?.pnBtAbscess === 1) {
      diagnosisSelect.push('Breast Abscess');
    }
    if (editData?.pnInf === 1) {
      diagnosisSelect.push('Wound Infection');
    }
    if (editData?.pnMalaria === 1) {
      diagnosisSelect.push('Malaria');
    }

    //procedure
    if (editData?.pnTransfusion === 1) {
      procedureSelect.push('Blood Transfusion');
    }
    if (editData?.pnMva === 1) {
      procedureSelect.push('MVA Info');
    }
    if (editData?.pnRemovalPlacenta === 1) {
      procedureSelect.push('Placenta Manual Removal');
    }
    //treatment
    if (editData?.pnOxytocin === 1) {
      treatmentSelect.push('IV/IM Oxytocin');
    }
    if (editData?.pnAntibioticInj === 1) {
      treatmentSelect.push('Antibiotic (IV/IM)');
    }
    if (editData?.pnMiso === 1) {
      treatmentSelect.push('Misoprostol Info');
    }
    if (editData?.pnAnticonvulsant === 1) {
      treatmentSelect.push('V Anticonvulsant Info');
    }
    if (editData?.pnMalariaTx === 1) {
      treatmentSelect.push('Malaria Treatment');
    }
  }

  const form = useForm<CreateRhSchema>({
    resolver: zodResolver(createRhSchema),
    defaultValues: {
      // id:editData?.id?? '',
      rhRegId: editData?.rhRegId ?? '',
      rhProvidedDate: editData?.rhProvidedDate ?? '',
      rhType: editData?.rhType ?? '',
      rhDonor: editData?.rhDonor ?? '',
      rhOrg: editData?.rhOrg ?? '',
      rhProject: editData?.rhProject ?? '',
      rhTsp: editData?.rhTsp ?? '',
      rhPlace: editData?.rhPlace ?? '',
      rhVillage: editData?.rhVillage ?? '',
      rhOtherVillage: editData?.rhOtherVillage ?? '',
      rhLate: editData?.rhLate ?? 0,
      rhProviderName: editData?.rhProviderName ?? '',
      rhProviderPosition: editData?.rhProviderPosition ?? '',
      rhWt: editData?.rhWt ?? '',
      rhHt: editData?.rhHt ?? '',
      rhBp: editData?.rhBp ?? '',
      rhPr: editData?.rhPr ?? '',
      rhRr: editData?.rhRr ?? '',
      rhTemp: editData?.rhTemp ?? '',
      rhPreg: editData?.rhPreg ?? '',
      rhLab: editData?.rhLab ?? 0,
      rhPac: editData?.rhPac ?? '',
      // rhGvb: editData?.rhGvb ?? '',
      rhDxOther: editData?.rhDxOther ?? '',
      rhProcedure: editData?.rhProcedure ?? '',
      rhTx: editData?.rhTx ?? '',
      rhOutcome: editData?.rhOutcome ?? '',
      rhDeathReason: editData?.rhDeathReason ?? '',
      rhRefTo: editData?.rhRefTo ?? '',
      // rhInsert: editData?.rhInsert ?? '',
      rhP: editData?.rhP ?? '',
      rhA: editData?.rhA ?? '',
      rhHe: editData?.rhHe ?? '',
      rhAge: editData?.rhAge ?? '',
      rhAgeUnit: editData?.rhAgeUnit ?? '',
      rhTempUnit: editData?.rhTempUnit ?? '',
      rhClnId: editData?.rhClnId ?? '',
      rhRefReason: editData?.rhRefReason ?? '',
      // rhUsrLogin: editData?.rhUsrLogin ?? '',
      // rhUpdate: editData?.rhUpdate ?? '',
      // rhStatus: editData?.rhStatus ?? '',
      // rhSync: editData?.rhSync ?? '',
      rhRemark: editData?.rhRemark ?? '',
      rhChiefComplain: editData?.rhChiefComplain ?? '',
      rhRefToOther: editData?.rhRefToOther ?? '',
      // rhMigrant: editData?.rhMigrant ?? '',
      rhIdp: editData?.rhIdp ?? '',
      rhDSee: editData?.rhDSee ?? '',
      rhDHear: editData?.rhDHear ?? '',
      rhDWalk: editData?.rhDWalk ?? '',
      rhDRembr: editData?.rhDRembr ?? '',
      rhDWash: editData?.rhDWash ?? '',
      rhDCommu: editData?.rhDCommu ?? '',
      // rhLacMother: editData?.rhLacMother ?? '',
      rhDisability: editData?.rhDisability ?? '',
      rhViar: editData?.rhViar ?? '',
      // lab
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
  function onSubmit(input: CreateRhSchema) {
    startCreateTransition(async () => {
      if (!isEdit) {
        const { error } = await createRh(input);
        if (error) {
          toast.error(error);
          return;
        }
        form.reset();
        toast.success('RH created');
      }
      if (isEdit) {
        startCreateTransition(async () => {
          const { error } = await updateRh({
            id: editData?.id ?? 0,
            labId: editData?.labId ?? editData.id,
            ...input,
          });

          if (error) {
            toast.error(error);
            return;
          }

          // form.reset();
          toast.success('RH updated');
          router.push('/rhs');
        });
      }
    });
  }

  if (isDesktop)
    return (
      <Card>
        <CardContent>
          <CardHeader className="px-0">
            <CardTitle>{isEdit ? 'Update RH' : ' Create RH'}</CardTitle>
            <CardDescription>
              Fill in the details below to {isEdit ? ' update' : ' create'} a
              RH.
            </CardDescription>
          </CardHeader>
          <CreateRhForm
            form={form}
            onSubmit={onSubmit}
            patientProp={editData?.patient}
            // diagnosisProp={diagnosisSelect}
            // procedureProp={procedureSelect}
            // treatmentProp={treatmentSelect}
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
          </CreateRhForm>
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
          <DrawerTitle>{isEdit ? 'Update Rh' : ' Create Rh'}</DrawerTitle>
          <DrawerDescription>
            Fill in the details below to {isEdit ? ' update ' : ' create'} a Rh.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter className="gap-2 sm:space-x-0">
          <DrawerClose asChild>
            <Button variant="outline">Crhel</Button>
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
