'use server';

import { unstable_noStore as noStore, revalidatePath } from 'next/cache';
import { getErrorMessage } from '@/lib/handle-error';
import prisma from '@/prisma/client';
import { CreatePncSchema } from './validations';
import { Pnc } from '@/types';
import { getSexValue, KDHWORGCODE } from '@/lib/constants';
import { formatedLocalDate, calculateAge, isAgeTenYearsOrMore } from '@/lib/utils';
import { constructFrom, endOfDay, parseISO, startOfDay } from 'date-fns';
import { authSession, logUserAction } from '@/lib/serverUtils';
import { labService } from '@/lib/service';

export async function createPnc(input: CreatePncSchema) {
  const authUser = await authSession();
  noStore();
  try {
    const {
      pnRegId,
      pnProvidedDate,
      pnAge,
      pnType,
      // pnDonor,
      pnOrg,
      pnProject,
      pnTsp,
      pnPlace,
      pnVillage,
      pnOtherVillage,
      pnLate,
      pnProviderName,
      pnAnSelfRep,
      pnProviderPosition,
      pnUsrLogin,
      // pnWt,
      // pnHt,
      pnBp,
      pnPr,
      pnRr,
      pnTemp,
      pnP,
      pnA,
      // pnAnaemia,
      // pnNipple,
      // pnUtrContraction,
      // pnVagBleeding,
      // pnWoundCond,
      pnLab,
      pnSepsis,
      pnPph,
      pnRpoc,
      pnEclampsia,
      pnBtAbscess,
      pnInf,
      pnMalaria,
      pnTransfusion,
      pnMva,
      pnRemovalPlacenta,
      pnOxytocin,
      pnAntibioticInj,
      pnMiso,
      pnAnticonvulsant,
      pnMalariaTx,
      pnB1,
      pnVitA,
      pnFeSo4,
      pnFp,
      pnOutcome,
      pnRefTo,
      pnRefToOther,
      pnRefReason,
      pnDeathReason,
      // pnInsert,
      pnHe,
      pnDDeli,
      // pn3Days,
      pnB1Unit,
      // pnAntibioticPo,
      // pnTeo,
      pnTx,
      pnDxOther,
      pnTxOther,
      pnAgeUnit,
      pnDx,
      pnTempUnit,
      pnVitAUnit,
      pnClnId,
      // pnUpdate,
      // pnStatus,
      // pnSync,
      pnRemark,
      pnNbc,
      // pnMigrant,
      pnIdp,
      pnDSee,
      pnDHear,
      pnDWalk,
      pnDRembr,
      pnDWash,
      pnDCommu,
      pnDisability,
      pnBSex1,
      pnBSex2,
      pnBSex3,
      //-----lab data
      labRdt,
      labMicroscopic,
      labHb,
      labBg,
      labRh,
      labUcg,
      labUSugar,
      labUProtein,
      labGono,
      labTricho,
      labCandida,
      labRpr,
      labTpha,
      labVdrl,
      labHiv,
      labHbv,
      labHcv,
      labSsource,
      labOther,
      labRbs,
    } = input;

    // Get projectId from VillageOrgProj based on selected clinic
    const villageOrgProj = await prisma.villageOrgProj.findFirst({
      where: { clnCode: pnClnId },
      select: { projCode: true },
    });
    const projectId = villageOrgProj?.projCode || '';

    if (!projectId) {
      return {
        data: null,
        error: 'Project not found for selected clinic. Please check clinic configuration.',
      };
    }

    const pnc = await prisma.pnc.findFirst({
      where: {
        pnRegId: pnRegId,
        pnProvidedDate: {
          gte: startOfDay(parseISO(formatedLocalDate(pnProvidedDate))),
          lte: endOfDay(parseISO(formatedLocalDate(pnProvidedDate))),
        },
      },
    });
    if (pnc) {
      return {
        data: null,
        error: 'Pnc Service Already taken today.',
      };
    }
    //check on server side
    const patient = await prisma.patient.findFirst({
      where: { regId: pnRegId, regSex: getSexValue('Female') },
    });

    if (!patient) {
      return {
        data: null,
        error: 'Patient not Found',
      };
    }

    // Check patient is at least 10 years old
    const age = calculateAge({
      regDate: patient.regDate,
      regAge: patient.regAge,
      regAgeUnit: patient.regAgeUnit,
      withUnit: true,
    });

    if (!isAgeTenYearsOrMore(age)) {
      return {
        data: null,
        error: 'Patient is younger than 12 years.',
      };
    }

    const insertedData = await prisma.pnc.create({
      data: {
        pnRegId,
        pnProvidedDate: formatedLocalDate(pnProvidedDate),
        pnAge,
        pnType,
        // pnDonor,
        pnOrg: KDHWORGCODE,
        pnProject: projectId,
        pnTsp,
        pnPlace,
        pnVillage,
        pnOtherVillage: pnVillage === 'OTH-001-VIL-001' ? pnOtherVillage : null,
        pnLate,
        pnProviderName,
        pnAnSelfRep,
        pnProviderPosition,
        pnUsrLogin: authUser?.user?.name,
        // pnWt,
        // pnHt,
        pnBp,
        pnPr,
        pnRr,
        pnTemp,
        pnP,
        pnA,
        // pnAnaemia,
        // pnNipple,
        // pnUtrContraction,
        // pnVagBleeding,
        // pnWoundCond,
        pnLab,
        pnSepsis,
        pnPph,
        pnRpoc,
        pnEclampsia,
        pnBtAbscess,
        pnInf,
        pnMalaria,
        pnTransfusion,
        pnMva,
        pnRemovalPlacenta,
        pnOxytocin,
        pnAntibioticInj,
        pnMiso,
        pnAnticonvulsant,
        pnMalariaTx,
        pnB1,
        pnVitA,
        pnFeSo4,
        pnFp,
        pnOutcome,
        pnRefTo,
        pnRefToOther,
        pnRefReason,
        pnDeathReason,
        pnInsert: new Date(),
        pnHe,
        pnDDeli: pnDDeli ? formatedLocalDate(pnDDeli) : null,
        // pn3Days,
        pnB1Unit,
        // pnAntibioticPo,
        // pnTeo,
        pnTx,
        pnDxOther,
        pnTxOther,
        pnAgeUnit,
        pnDx,
        pnTempUnit: pnTemp ? pnTempUnit : null,
        pnVitAUnit,
        pnClnId,
        pnUpdate: new Date(),
        pnStatus: 1,
        // pnSync,
        pnRemark,
        pnNbc,
        // pnMigrant,
        pnIdp,
        pnDSee,
        pnDHear,
        pnDWalk,
        pnDRembr,
        pnDWash,
        pnDCommu,
        pnDisability,
        pnBSex1,
        pnBSex2,
        pnBSex3,
      },
    });
    await labService({
      labRegId: pnRegId,
      labProvidedDate: formatedLocalDate(pnProvidedDate),
      labPlace: pnPlace,
      labVillage: pnVillage,
      id: insertedData.id,
      labRdt,
      labMicroscopic,
      labHb,
      labBg,
      labRh,
      labUcg,
      labUSugar,
      labUProtein,
      labGono,
      labTricho,
      labCandida,
      labRpr,
      labTpha,
      labVdrl,
      labHiv,
      labHbv,
      labHcv,
      labSsource: 'pn',
      labOther,
      labRbs,
      labTest: pnLab,
      labInsert: new Date(),
      labUpdate: new Date(),
      labOrg: KDHWORGCODE,
    });
    revalidatePath('/');

    return {
      data: null,
      error: null,
    };
  } catch (err) {
    return {
      data: null,
      error: getErrorMessage(err),
    };
  }
}

export async function updatePnc(
  input: CreatePncSchema & { id: number } & { labId: number }
) {
  noStore();
  const {
    id,
    pnRegId,
    pnProvidedDate,
    pnAge,
    pnType,
    // pnDonor,
    pnOrg,
    pnProject,
    pnTsp,
    pnPlace,
    pnVillage,
    pnOtherVillage,
    pnLate,
    pnProviderName,
    pnAnSelfRep,
    pnProviderPosition,
    // pnUsrLogin,
    // pnWt,
    // pnHt,
    pnBp,
    pnPr,
    pnRr,
    pnTemp,
    pnP,
    pnA,
    // pnAnaemia,
    // pnNipple,
    // pnUtrContraction,
    // pnVagBleeding,
    // pnWoundCond,
    pnLab,
    pnSepsis,
    pnPph,
    pnRpoc,
    pnEclampsia,
    pnBtAbscess,
    pnInf,
    pnMalaria,
    pnTransfusion,
    pnMva,
    pnRemovalPlacenta,
    pnOxytocin,
    pnAntibioticInj,
    pnMiso,
    pnAnticonvulsant,
    pnMalariaTx,
    pnB1,
    pnVitA,
    pnFeSo4,
    pnFp,
    pnOutcome,
    pnRefTo,
    pnRefToOther,
    pnRefReason,
    pnDeathReason,
    // pnInsert,
    pnHe,
    pnDDeli,
    // pn3Days,
    pnB1Unit,
    // pnAntibioticPo,
    // pnTeo,
    pnTx,
    pnDxOther,
    pnTxOther,
    pnAgeUnit,
    pnDx,
    pnTempUnit,
    pnVitAUnit,
    pnClnId,
    // pnUpdate,
    // pnStatus,
    // pnSync,
    pnRemark,
    pnNbc,
    // pnMigrant,
    pnIdp,
    pnDSee,
    pnDHear,
    pnDWalk,
    pnDRembr,
    pnDWash,
    pnDCommu,
    pnDisability,
    pnBSex1,
    pnBSex2,
    pnBSex3,
    //-----lab data
    labId,
    labRdt,
    labMicroscopic,
    labHb,
    labBg,
    labRh,
    labUcg,
    labUSugar,
    labUProtein,
    labGono,
    labTricho,
    labCandida,
    labRpr,
    labTpha,
    labVdrl,
    labHiv,
    labHbv,
    labHcv,
    labSsource,
    labOther,
    labRbs,
  } = input;

    // Get projectId from VillageOrgProj based on selected clinic
    const villageOrgProj = await prisma.villageOrgProj.findFirst({
      where: { clnCode: pnClnId },
      select: { projCode: true },
    });
    const projectId = villageOrgProj?.projCode || '';

    if (!projectId) {
      return {
        data: null,
        error: 'Project not found for selected clinic. Please check clinic configuration.',
      };
    }

  try {
    const authUser = await authSession();
    await prisma.pnc.update({
      where: { id: id },
      data: {
        pnRegId,
        pnProvidedDate: formatedLocalDate(pnProvidedDate),
        pnAge,
        pnType,
        // pnDonor,
        pnOrg: KDHWORGCODE,
        pnProject: projectId,
        pnTsp,
        pnPlace,
        pnVillage,
        pnOtherVillage: pnVillage === 'OTH-001-VIL-001' ? pnOtherVillage : null,
        pnLate,
        pnProviderName,
        pnAnSelfRep,
        pnProviderPosition,
        pnUsrLogin: authUser?.user?.name,
        // pnWt,
        // pnHt,
        pnBp,
        pnPr,
        pnRr,
        pnTemp,
        pnP,
        pnA,
        // pnAnaemia,
        // pnNipple,
        // pnUtrContraction,
        // pnVagBleeding,
        // pnWoundCond,
        pnLab,
        pnSepsis,
        pnPph,
        pnRpoc,
        pnEclampsia,
        pnBtAbscess,
        pnInf,
        pnMalaria,
        pnTransfusion,
        pnMva,
        pnRemovalPlacenta,
        pnOxytocin,
        pnAntibioticInj,
        pnMiso,
        pnAnticonvulsant,
        pnMalariaTx,
        pnB1,
        pnVitA,
        pnFeSo4,
        pnFp,
        pnOutcome,
        pnRefTo,
        pnRefToOther,
        pnRefReason,
        pnDeathReason,
        // pnInsert,
        pnHe,
        pnDDeli: pnDDeli ? formatedLocalDate(pnDDeli) : null,
        // pn3Days,
        pnB1Unit,
        // pnAntibioticPo,
        // pnTeo,
        pnTx,
        pnDxOther,
        pnTxOther,
        pnAgeUnit,
        pnDx,
        pnTempUnit: pnTemp ? pnTempUnit : null,
        pnVitAUnit,
        pnClnId,
        pnUpdate: new Date(),
        pnStatus: 2,
        // pnSync,
        pnRemark,
        pnNbc,
        // pnMigrant,
        pnIdp,
        pnDSee,
        pnDHear,
        pnDWalk,
        pnDRembr,
        pnDWash,
        pnDCommu,
        pnDisability,
        pnBSex1,
        pnBSex2,
        pnBSex3,
      },
    });
    const labData = {
      id: labId,
      labRegId: pnRegId,
      labProvidedDate: formatedLocalDate(pnProvidedDate),
      labPlace: pnPlace,
      labVillage: pnVillage,
      labRdt,
      labMicroscopic,
      labHb,
      labBg,
      labRh,
      labUcg,
      labUSugar,
      labUProtein,
      labGono,
      labTricho,
      labCandida,
      labRpr,
      labTpha,
      labVdrl,
      labHiv,
      labHbv,
      labHcv,
      labSsource: 'pn',
      labOther,
      labRbs,
      labTest: pnLab,
      labInsert: new Date(),
      labUpdate: new Date(),
      labOrg: KDHWORGCODE,
    };
    await labService(labData);
    revalidatePath('/');

    return {
      data: null,
      error: null,
    };
  } catch (err) {
    return {
      data: null,
      error: getErrorMessage(err),
    };
  }
}

export async function updatePncs(input: { ids: number[]; pnc: Pnc }) {
  noStore();
  try {
    await prisma.pnc.updateMany({
      where: {
        id: {
          in: input.ids,
        },
      },
      data: {
        ...input.pnc,
      },
    });

    revalidatePath('/');

    return {
      data: null,
      error: null,
    };
  } catch (err) {
    return {
      data: null,
      error: getErrorMessage(err),
    };
  }
}

export async function deletePnc(input: { id: string }) {
  try {
    const deletedPnc = await prisma.pnc.update({
      where: {
        id: +input.id,
      },
      data: { pnStatus: 3 },
    });
    if (deletedPnc) {
      try {
        await logUserAction(
          `PNC delete ${deletedPnc.pnRegId} at ${formatedLocalDate(deletedPnc.pnProvidedDate)} in project ${deletedPnc.pnProject}`, // action
          'delete' // actionType
        );
      } catch (error) {
        console.error('Error logging user action:', error);
      }
    }
    // revalidatePath('/');
    return {
      data: null,
      error: null,
    };
  } catch (err) {
    return {
      data: null,
      error: getErrorMessage(err),
    };
  }
}

export async function deletePncs(input: { ids: number[] }) {
  try {
    const deletedPncs = await prisma.pnc.updateMany({
      where: {
        id: {
          in: input.ids,
        },
      },
      data: { pnStatus: 3 },
    });

    if (deletedPncs) {
      try {
        await logUserAction(
          `PNC delete many by ID : ${input.ids}`, // action
          'delete' // actionType
        );
      } catch (error) {
        console.error('Error logging user action:', error);
      }
    }

    revalidatePath('/');

    return {
      data: null,
      error: null,
    };
  } catch (err) {
    return {
      data: null,
      error: getErrorMessage(err),
    };
  }
}

export async function getChunkedPncs(input: { chunkSize?: number } = {}) {
  try {
    const chunkSize = input.chunkSize ?? 1000;

    let totalPncs = 0;
    await prisma.pnc.count().then((count) => {
      totalPncs = count;
    });

    const totalChunks = Math.ceil(totalPncs / chunkSize);

    let chunkedPncs;

    for (let i = 0; i < totalChunks; i++) {
      chunkedPncs = await prisma.pnc
        .findMany({
          take: chunkSize,
          skip: i * chunkSize,
        })
        .then((pncs) =>
          pncs.map((pnc) => ({
            ...pnc,
          }))
        );
    }

    return {
      data: chunkedPncs,
      error: null,
    };
  } catch (err) {
    return {
      data: null,
      error: getErrorMessage(err),
    };
  }
}
