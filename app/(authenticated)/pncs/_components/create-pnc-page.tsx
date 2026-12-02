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

import { CreatePncForm } from './create-pnc-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Link from 'next/link';

import { createPncSchema, CreatePncSchema } from '../_lib/validations';
import { createPnc, updatePnc } from '../_lib/actions';
import { useRouter } from 'next/navigation';

export function CreatePncCard({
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

  const form = useForm<CreatePncSchema>({
    resolver: zodResolver(createPncSchema),
    defaultValues: {
      // id:editData?.id?? '',
      pnRegId: editData?.pnRegId ?? '',
      pnProvidedDate: editData?.pnProvidedDate ?? '',
      pnAge: editData?.pnAge ?? '',
      pnType: editData?.pnType ?? '',
      pnDonor: editData?.pnDonor ?? '',
      pnOrg: editData?.pnOrg ?? '',
      pnProject: editData?.pnProject ?? '',
      pnTsp: editData?.pnTsp ?? '',
      pnPlace: editData?.pnPlace ?? '',
      pnVillage: editData?.pnVillage ?? '',
      pnOtherVillage: editData?.pnOtherVillage ?? '',
      pnLate: editData?.pnLate ?? 0,
      pnProviderName: editData?.pnProviderName ?? '',
      pnAnSelfRep: editData?.pnAnSelfRep ?? '',
      pnProviderPosition: editData?.pnProviderPosition ?? '',
      pnUsrLogin: editData?.pnUsrLogin ?? '',
      // pnWt: editData?.pnWt ?? '',
      // pnHt: editData?.pnHt ?? '',
      pnBp: editData?.pnBp ?? '',
      pnPr: editData?.pnPr ?? '',
      pnRr: editData?.pnRr ?? '',
      pnTemp: editData?.pnTemp ?? '',
      pnP: editData?.pnP ?? '',
      pnA: editData?.pnA ?? '',
      // pnAnaemia: editData?.pnAnaemia ?? '',
      // pnNipple: editData?.pnNipple ?? '',
      // pnUtrContraction: editData?.pnUtrContraction ?? '',
      // pnVagBleeding: editData?.pnVagBleeding ?? '',
      // pnWoundCond: editData?.pnWoundCond ?? '',
      pnLab: editData?.pnLab ?? 0,
      pnSepsis: editData?.pnSepsis ?? '',
      pnPph: editData?.pnPph ?? '',
      pnRpoc: editData?.pnRpoc ?? '',
      pnEclampsia: editData?.pnEclampsia ?? '',
      pnBtAbscess: editData?.pnBtAbscess ?? '',
      pnInf: editData?.pnInf ?? '',
      pnMalaria: editData?.pnMalaria ?? '',
      pnTransfusion: editData?.pnTransfusion ?? '',
      pnMva: editData?.pnMva ?? '',
      pnRemovalPlacenta: editData?.pnRemovalPlacenta ?? '',
      pnOxytocin: editData?.pnOxytocin ?? '',
      pnAntibioticInj: editData?.pnAntibioticInj ?? '',
      pnMiso: editData?.pnMiso ?? '',
      pnAnticonvulsant: editData?.pnAnticonvulsant ?? '',
      pnMalariaTx: editData?.pnMalariaTx ?? '',
      pnB1: editData?.pnB1 ?? '',
      pnVitA: editData?.pnVitA ?? '',
      pnFeSo4: editData?.pnFeSo4 ?? '',
      pnFp: editData?.pnFp ?? '',
      pnOutcome: editData?.pnOutcome ?? '',
      pnRefTo: editData?.pnRefTo ?? '',
      pnRefToOther: editData?.pnRefToOther ?? '',
      pnRefReason: editData?.pnRefReason ?? '',
      pnDeathReason: editData?.pnDeathReason ?? '',
      // pnInsert: editData?.pnInsert ?? '',
      pnHe: editData?.pnHe ?? '',
      pnDDeli: editData?.pnDDeli ?? '',
      // pn3Days: editData?.pn3Days ?? '',
      pnB1Unit: editData?.pnB1Unit ?? '',
      // pnAntibioticPo: editData?.pnAntibioticPo ?? '',
      // pnTeo: editData?.pnTeo ?? '',
      pnTx: editData?.pnTx ?? '',
      pnDxOther: editData?.pnDxOther ?? '',
      pnTxOther: editData?.pnTxOther ?? '',
      pnAgeUnit: editData?.pnAgeUnit ?? '',
      pnDx: editData?.pnDx ?? '',
      pnTempUnit: editData?.pnTempUnit ?? '',
      pnVitAUnit: editData?.pnVitAUnit ?? '',
      pnClnId: editData?.pnClnId ?? '',
      // pnUpdate: editData?.pnUpdate ?? '',
      // pnStatus: editData?.pnStatus ?? '',
      // pnSync: editData?.pnSync ?? '',
      pnRemark: editData?.pnRemark ?? '',
      pnNbc: editData?.pnNbc ?? '',
      // pnMigrant: editData?.pnMigrant ?? '',
      pnIdp: editData?.pnIdp ?? '',
      pnDSee: editData?.pnDSee ?? '',
      pnDHear: editData?.pnDHear ?? '',
      pnDWalk: editData?.pnDWalk ?? '',
      pnDRembr: editData?.pnDRembr ?? '',
      pnDWash: editData?.pnDWash ?? '',
      pnDCommu: editData?.pnDCommu ?? '',
      pnDisability: editData?.pnDisability ?? '',
      pnBSex1: editData?.pnBSex1 ?? '',
      pnBSex2: editData?.pnBSex2 ?? '',
      pnBSex3: editData?.pnBSex3 ?? '',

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
  function onSubmit(input: CreatePncSchema) {
    startCreateTransition(async () => {
      if (!isEdit) {
        const { error } = await createPnc(input);
        if (error) {
          toast.error(error);
          return;
        }
        form.reset();
        toast.success('PNC created');
      }
      if (isEdit) {
        startCreateTransition(async () => {
          const { error } = await updatePnc({
            id: editData?.id ?? 0,
            labId: editData?.labId ?? editData.id,
            ...input,
          });

          if (error) {
            toast.error(error);
            return;
          }

          // form.reset();
          toast.success('PNC updated');

          router.push('/pncs');
        });
      }
    });
  }

  if (isDesktop)
    return (
      <Card>
        <CardContent>
          <CardHeader className="px-0">
            <CardTitle>{isEdit ? 'Update PNC' : ' Create PNC'}</CardTitle>
            <CardDescription>
              Fill in the details below to {isEdit ? ' update' : ' create'} a
              PNC.
            </CardDescription>
          </CardHeader>
          <CreatePncForm
            form={form}
            onSubmit={onSubmit}
            patientProp={editData?.patient}
            diagnosisProp={diagnosisSelect}
            procedureProp={procedureSelect}
            treatmentProp={treatmentSelect}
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
          </CreatePncForm>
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
          <DrawerTitle>{isEdit ? 'Update Pnc' : ' Create Pnc'}</DrawerTitle>
          <DrawerDescription>
            Fill in the details below to {isEdit ? ' update ' : ' create'} a
            Pnc.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter className="gap-2 sm:space-x-0">
          <DrawerClose asChild>
            <Button variant="outline">Cpncel</Button>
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
