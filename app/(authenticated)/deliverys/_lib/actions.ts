'use server';

import { unstable_noStore as noStore, revalidatePath } from 'next/cache';
import { getErrorMessage } from '@/lib/handle-error';
import prisma from '@/prisma/client';
import { CreateDeliverySchema } from './validations';
import { Delivery } from '@/types';
import { getSexValue, KDHWORGCODE } from '@/lib/constants';
import { formatedLocalDate, calculateAge, isAgeTenYearsOrMore } from '@/lib/utils';
import { authSession, logUserAction } from '@/lib/serverUtils';
import { labService } from '@/lib/service';

export async function createDelivery(input: CreateDeliverySchema) {
  const authUser = await authSession();
  noStore();
  try {
    const {
      deliRegId,
      deliProvidedDate,
      deliDonor,
      deliOrg,
      deliProject,
      deliTsp,
      deliVillage,
      deliOtherVillage,
      deliLate,
      deliProviderName,
      deliProviderPosition,
      deliUsrLogin,
      deliDefectOther,
      deliMComplication,
      deliMProcedure,
      deliMTx,
      deliMRefReason,
      deliMDeathReason,
      deliBRefReason,
      deliBDeathReason,
      deliAge,
      deliType,
      deliPlace,
      deliDeliType,
      deliGp,
      deliG,
      deliP,
      deliA,
      deliEpi,
      deliDefect,
      deliPN6,
      deliLab,
      deliMOutcome,
      deliMRefTo,
      deliBOutcome,
      deliBDeliOutcome,
      deliBSex1,
      deliBApgar1,
      deliResTowel,
      deliResMask,
      deliResSuction,
      deliResCompression,
      deliResStimulation,
      deliBCCut1,
      deliBBF1,
      deliBRefTo,
      deliBWT1,
      deliAnSelfRep,
      deliPOFDelivery,
      deliTemp,
      deliPR,
      deliBP,
      deliBSex2,
      deliBWT2,
      deliBBF2,
      deliBBF3,
      deliAgeUnit,
      deliTempUnit,
      deliClnId,
      deliBApgar2,
      deliBApgar3,
      deliBSex3,
      deliBWT3,
      deliBCCut2,
      deliBCCut3,
      deliAdmissionDate,
      deliInsert,
      deliUpdate,
      deliStatus,
      // deliSync,
      deliRemark,
      // deliTime,
      deliMigrant,
      deliIDP,
      deliDSee,
      deliDHear,
      deliDWalk,
      deliDRembr,
      deliDWash,
      deliDCommu,
      deliDisability,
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
      where: { clnCode: deliClnId },
      select: { projCode: true },
    });
    const projectId = villageOrgProj?.projCode || '';

    if (!projectId) {
      return {
        data: null,
        error: 'Project not found for selected clinic. Please check clinic configuration.',
      };
    }

    ////console.log('input Delivery : ', input);
    //check on server side
    const patient = await prisma.patient.findFirst({
      where: { regId: deliRegId, regSex: getSexValue('Female') },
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

    const delivery = await prisma.delivery.create({
      data: {
        deliRegId,
        deliProvidedDate: formatedLocalDate(deliProvidedDate),
        deliDonor,
        deliOrg: 'CPI-05',
        deliProject: projectId,
        deliTsp,
        deliVillage,
        deliOtherVillage: deliVillage === 'OTH-001-VIL-001' ? deliOtherVillage : null,
        deliLate,
        deliProviderName,
        deliProviderPosition,
        deliUsrLogin: authUser?.user?.name,
        deliDefectOther,
        deliMComplication,
        deliMProcedure,
        deliMTx,
        deliMRefReason,
        deliMDeathReason,
        deliBRefReason,
        deliBDeathReason,
        deliAge,
        deliType,
        deliPlace,
        deliDeliType,
        deliGp,
        deliG,
        deliP,
        deliA,
        deliEpi,
        deliDefect,
        deliPN6,
        deliLab,
        deliMOutcome,
        deliMRefTo,
        deliBOutcome,
        deliBDeliOutcome,
        deliBSex1,
        deliBApgar1,
        deliResTowel,
        deliResMask,
        deliResSuction,
        deliResCompression,
        deliResStimulation,
        deliBCCut1,
        deliBBF1,
        deliBRefTo,
        deliBWT1,
        deliAnSelfRep,
        deliPOFDelivery,
        deliTemp,
        deliPR,
        deliBP,
        deliBSex2,
        deliBWT2,
        deliBBF2,
        deliBBF3,
        deliAgeUnit,
        deliTempUnit: deliTemp ? deliTempUnit : null,
        deliClnId,
        deliBApgar2,
        deliBApgar3,
        deliBSex3,
        deliBWT3,
        deliBCCut2,
        deliBCCut3,
        // deliAdmissionDate,
        deliInsert: new Date(),
        deliUpdate: new Date(),
        deliStatus: 1,
        // deliSync,
        deliRemark,
        // deliTime,
        deliMigrant,
        deliIDP,
        deliDSee,
        deliDHear,
        deliDWalk,
        deliDRembr,
        deliDWash,
        deliDCommu,
        deliDisability,
      },
    });

    //   data:,
    // });
    const labData = {
      labRegId: deliRegId,
      labProvidedDate: formatedLocalDate(deliProvidedDate),
      labPlace: deliPlace,
      labVillage: deliVillage,
      id: delivery.id,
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
      labSsource: 'deli',
      labOther,
      labRbs,
      labTest: deliLab,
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

export async function updateDelivery(
  input: CreateDeliverySchema & { id: number } & { labId: number }
) {
  const authUser = await authSession();
  noStore();

  const {
    id,
    deliRegId,
    deliProvidedDate,
    deliDonor,
    // deliOrg: 'CPI-05',
    deliProject,
    deliTsp,
    deliVillage,
    deliOtherVillage,
    deliLate,
    deliProviderName,
    deliProviderPosition,
    deliUsrLogin,
    deliDefectOther,
    deliMComplication,
    deliMProcedure,
    deliMTx,
    deliMRefReason,
    deliMDeathReason,
    deliBRefReason,
    deliBDeathReason,
    deliAge,
    deliType,
    deliPlace,
    deliDeliType,
    deliGp,
    deliG,
    deliP,
    deliA,
    deliEpi,
    deliDefect,
    deliPN6,
    deliLab,
    deliMOutcome,
    deliMRefTo,
    deliBOutcome,
    deliBDeliOutcome,
    deliBSex1,
    deliBApgar1,
    deliResTowel,
    deliResMask,
    deliResSuction,
    deliResCompression,
    deliResStimulation,
    deliBCCut1,
    deliBBF1,
    deliBRefTo,
    deliBWT1,
    deliAnSelfRep,
    deliPOFDelivery,
    deliTemp,
    deliPR,
    deliBP,
    deliBSex2,
    deliBWT2,
    deliBBF2,
    deliBBF3,
    deliAgeUnit,
    deliTempUnit,
    deliClnId,
    deliBApgar2,
    deliBApgar3,
    deliBSex3,
    deliBWT3,
    deliBCCut2,
    deliBCCut3,
    deliAdmissionDate,
    deliInsert,
    deliUpdate,
    deliStatus,
    // deliSync,
    deliRemark,
    // deliTime,
    deliMigrant,
    deliIDP,
    deliDSee,
    deliDHear,
    deliDWalk,
    deliDRembr,
    deliDWash,
    deliDCommu,
    deliDisability,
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
      where: { clnCode: deliClnId },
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
    await prisma.delivery.update({
      where: { id: id },
      data: {
        deliRegId,
        deliProvidedDate: formatedLocalDate(deliProvidedDate),
        deliDonor,
        deliOrg: 'CPI-05',
        deliProject: projectId,
        deliTsp,
        deliVillage,
        deliOtherVillage: deliVillage === 'OTH-001-VIL-001' ? deliOtherVillage : null,
        deliLate,
        deliProviderName,
        deliProviderPosition,
        deliUsrLogin: authUser?.user?.name,
        deliDefectOther,
        deliMComplication,
        deliMProcedure,
        deliMTx,
        deliMRefReason,
        deliMDeathReason,
        deliBRefReason,
        deliBDeathReason,
        deliAge,
        deliType,
        deliPlace,
        deliDeliType,
        deliGp,
        deliG,
        deliP,
        deliA,
        deliEpi,
        deliDefect,
        deliPN6,
        deliLab,
        deliMOutcome,
        deliMRefTo,
        deliBOutcome,
        deliBDeliOutcome,
        deliBSex1,
        deliBApgar1,
        deliResTowel,
        deliResMask,
        deliResSuction,
        deliResCompression,
        deliResStimulation,
        deliBCCut1,
        deliBBF1,
        deliBRefTo,
        deliBWT1,
        deliAnSelfRep,
        deliPOFDelivery,
        deliTemp,
        deliPR,
        deliBP,
        deliBSex2,
        deliBWT2,
        deliBBF2,
        deliBBF3,
        deliAgeUnit,
        deliTempUnit: deliTemp ? deliTempUnit : null,
        deliClnId,
        deliBApgar2,
        deliBApgar3,
        deliBSex3,
        deliBWT3,
        deliBCCut2,
        deliBCCut3,
        // deliAdmissionDate,
        deliInsert,
        deliUpdate: new Date(),
        deliStatus: 2,
        // deliSync,
        deliRemark,
        // deliTime,
        deliMigrant,
        deliIDP,
        deliDSee,
        deliDHear,
        deliDWalk,
        deliDRembr,
        deliDWash,
        deliDCommu,
        deliDisability,
      },
    });

    const labData = {
      id: labId,
      labRegId: deliRegId,
      labProvidedDate: formatedLocalDate(deliProvidedDate),
      labPlace: deliPlace,
      labVillage: deliVillage,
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
      labSsource: 'deli',
      labOther,
      labRbs,
      labTest: deliLab,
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

export async function updateDeliverys(input: {
  ids: number[];
  delivery: Delivery;
}) {
  noStore();
  try {
    await prisma.delivery.updateMany({
      where: {
        id: {
          in: input.ids,
        },
      },
      data: {
        ...input.delivery,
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

export async function deleteDelivery(input: { id: string }) {
  try {
    const deletedDelivery = await prisma.delivery.update({
      where: {
        id: +input.id,
      },
      data: { deliStatus: 3 },
    });

    if (deletedDelivery) {
      try {
        await logUserAction(
          `DELIVERY delete ${deletedDelivery.deliRegId} at ${formatedLocalDate(deletedDelivery.deliProvidedDate)} in project ${deletedDelivery.deliProject}`, // action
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

export async function deleteDeliverys(input: { ids: number[] }) {
  try {
    const deletedDeliverys = await prisma.delivery.updateMany({
      where: {
        id: {
          in: input.ids,
        },
      },
      data: { deliStatus: 3 },
    });

    if (deletedDeliverys) {
      try {
        await logUserAction(
          `DELIVERY delete many by ID : ${input.ids}`, // action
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

export async function getChunkedDeliverys(input: { chunkSize?: number } = {}) {
  try {
    const chunkSize = input.chunkSize ?? 1000;

    let totalDeliverys = 0;
    await prisma.delivery.count().then((count) => {
      totalDeliverys = count;
    });

    const totalChunks = Math.ceil(totalDeliverys / chunkSize);

    let chunkedDeliverys;

    for (let i = 0; i < totalChunks; i++) {
      chunkedDeliverys = await prisma.delivery
        .findMany({
          take: chunkSize,
          skip: i * chunkSize,
        })
        .then((deliverys) =>
          deliverys.map((delivery) => ({
            ...delivery,
          }))
        );
    }

    return {
      data: chunkedDeliverys,
      error: null,
    };
  } catch (err) {
    return {
      data: null,
      error: getErrorMessage(err),
    };
  }
}
