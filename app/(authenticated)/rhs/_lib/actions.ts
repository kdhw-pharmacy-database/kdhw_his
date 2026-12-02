'use server';

import { unstable_noStore as noStore, revalidatePath } from 'next/cache';
import { getErrorMessage } from '@/lib/handle-error';
import prisma from '@/prisma/client';
import { CreateRhSchema } from './validations';
import { Rh } from '@/types';
import { getSexValue, KDHWORGCODE } from '@/lib/constants';
import { formatedLocalDate } from '@/lib/utils';
import { endOfDay, parseISO, startOfDay } from 'date-fns';
import { authSession, logUserAction } from '@/lib/serverUtils';
import { labService } from '@/lib/service';

export async function createRh(input: CreateRhSchema) {
  const authUser = await authSession();
  noStore();

  try {
    const {
      rhRegId,
      rhProvidedDate,
      rhType,
      rhDonor,
      rhOrg,
      rhProject,
      rhTsp,
      rhPlace,
      rhVillage,
      rhOtherVillage,
      rhLate,
      rhProviderName,
      rhProviderPosition,
      rhWt,
      rhHt,
      rhBp,
      rhPr,
      rhRr,
      rhTemp,
      rhPreg,
      rhLab,
      rhPac,
      // rhGvb,
      rhDxOther,
      rhProcedure,
      rhTx,
      rhOutcome,
      rhDeathReason,
      rhRefTo,
      // rhInsert,
      rhP,
      rhA,
      rhHe,
      rhAge,
      rhAgeUnit,
      rhTempUnit,
      rhClnId,
      rhRefReason,
      // rhUsrLogin,
      // rhUpdate,
      // rhStatus,
      // rhSync,
      rhRemark,
      rhChiefComplain,
      rhRefToOther,
      // rhMigrant,
      rhIdp,
      rhDSee,
      rhDHear,
      rhDWalk,
      rhDRembr,
      rhDWash,
      rhDCommu,
      // rhLacMother,
      rhDisability,
      rhViar,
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
      where: { clnCode: rhClnId },
      select: { projCode: true },
    });
    const projectId = villageOrgProj?.projCode || '';

    if (!projectId) {
      return {
        data: null,
        error: 'Project not found for selected clinic. Please check clinic configuration.',
      };
    }

    const rh = await prisma.rh.findFirst({
      where: {
        rhRegId: rhRegId,
        rhProvidedDate: {
          gte: startOfDay(parseISO(formatedLocalDate(rhProvidedDate))),
          lte: endOfDay(parseISO(formatedLocalDate(rhProvidedDate))),
        },
      },
    });
    if (rh) {
      return {
        data: null,
        error: 'Rh Service Already taken today.',
      };
    }
    //check on server side
    const patient = await prisma.patient.findFirst({
      where: { regId: rhRegId, regSex: getSexValue('Female') },
    });

    if (!patient) {
      return {
        data: null,
        error: 'Patient not Found',
      };
    }

    const newRh = await prisma.rh.create({
      data: {
        rhRegId,
        rhProvidedDate: formatedLocalDate(rhProvidedDate),
        rhType,
        rhDonor,
        rhOrg: KDHWORGCODE,
        rhProject: projectId,
        rhTsp,
        rhPlace,
        rhVillage,
        rhOtherVillage: rhVillage === 'OTH-001-VIL-001' ? rhOtherVillage : null,
        rhLate,
        rhProviderName,
        rhProviderPosition,
        rhWt,
        rhHt,
        rhBp,
        rhPr,
        rhRr,
        rhTemp,
        rhPreg,
        rhLab,
        rhPac,
        // rhGvb,
        rhDxOther,
        rhProcedure,
        rhTx,
        rhOutcome,
        rhDeathReason,
        rhRefTo,
        rhInsert: new Date(),
        rhP,
        rhA,
        rhHe,
        rhAge,
        rhAgeUnit,
        rhTempUnit: rhTemp ? rhTempUnit : null,
        rhClnId,
        rhRefReason,
        rhUsrLogin: authUser?.user?.name,
        rhUpdate: new Date(),
        rhStatus: 1,
        // rhSync,
        rhRemark,
        rhChiefComplain,
        rhRefToOther,
        // rhMigrant,
        rhIdp,
        rhDSee,
        rhDHear,
        rhDWalk,
        rhDRembr,
        rhDWash,
        rhDCommu,
        // rhLacMother,
        rhDisability,
        rhViar,
      },
    });

    await labService({
      labRegId: rhRegId,
      labProvidedDate: formatedLocalDate(rhProvidedDate),
      labPlace: rhPlace,
      labVillage: rhVillage,
      id: newRh.id,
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
      labSsource: 'rh',
      labOther,
      labRbs,
      labTest: rhLab,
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

export async function updateRh(
  input: CreateRhSchema & { id: number } & { labId: number }
) {
  const authUser = await authSession();
  noStore();

  const {
    id,
    rhRegId,
    rhProvidedDate,
    rhType,
    rhDonor,
    rhOrg,
    rhProject,
    rhTsp,
    rhPlace,
    rhVillage,
    rhOtherVillage,
    rhLate,
    rhProviderName,
    rhProviderPosition,
    rhWt,
    rhHt,
    rhBp,
    rhPr,
    rhRr,
    rhTemp,
    rhPreg,
    rhLab,
    rhPac,
    // rhGvb,
    rhDxOther,
    rhProcedure,
    rhTx,
    rhOutcome,
    rhDeathReason,
    rhRefTo,
    // rhInsert,
    rhP,
    rhA,
    rhHe,
    rhAge,
    rhAgeUnit,
    rhTempUnit,
    rhClnId,
    rhRefReason,
    // rhUsrLogin,
    // rhUpdate,
    // rhStatus,
    // rhSync,
    rhRemark,
    rhChiefComplain,
    rhRefToOther,
    // rhMigrant,
    rhIdp,
    rhDSee,
    rhDHear,
    rhDWalk,
    rhDRembr,
    rhDWash,
    rhDCommu,
    // rhLacMother,
    rhDisability,
    rhViar,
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
      where: { clnCode: rhClnId },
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
    await prisma.rh.update({
      where: { id: id },
      data: {
        rhRegId,
        rhProvidedDate: formatedLocalDate(rhProvidedDate),
        rhType,
        rhDonor,
        rhOrg: KDHWORGCODE,
        rhProject: projectId,
        rhTsp,
        rhPlace,
        rhVillage,
        rhOtherVillage: rhVillage === 'OTH-001-VIL-001' ? rhOtherVillage : null,
        rhLate,
        rhProviderName,
        rhProviderPosition,
        rhWt,
        rhHt,
        rhBp,
        rhPr,
        rhRr,
        rhTemp,
        rhPreg,
        rhLab,
        rhPac,
        // rhGvb,
        rhDxOther,
        rhProcedure,
        rhTx,
        rhOutcome,
        rhDeathReason,
        rhRefTo,
        // rhInsert,
        rhP,
        rhA,
        rhHe,
        rhAge,
        rhAgeUnit,
        rhTempUnit: rhTemp ? rhTempUnit : null,
        rhClnId,
        rhRefReason,
        rhUsrLogin: authUser?.user?.name,
        rhUpdate: new Date(),
        rhStatus: 2,
        // rhSync,
        rhRemark,
        rhChiefComplain,
        rhRefToOther,
        // rhMigrant,
        rhIdp,
        rhDSee,
        rhDHear,
        rhDWalk,
        rhDRembr,
        rhDWash,
        rhDCommu,
        // rhLacMother,
        rhDisability,
        rhViar,
      },
    });

    await labService({
      id: labId,
      labRegId: rhRegId,
      labProvidedDate: formatedLocalDate(rhProvidedDate),
      labPlace: rhPlace,
      labVillage: rhVillage,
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
      labSsource: 'rh',
      labOther,
      labRbs,
      labTest: rhLab,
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

export async function updateRhs(input: { ids: number[]; rh: Rh }) {
  noStore();
  try {
    await prisma.rh.updateMany({
      where: {
        id: {
          in: input.ids,
        },
      },
      data: {
        ...input.rh,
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

export async function deleteRh(input: { id: string }) {
  try {
    const deletedRh = await prisma.rh.update({
      where: {
        id: +input.id,
      },
      data: { rhStatus: 3 },
    });

    if (deletedRh) {
      try {
        await logUserAction(
          `RH delete ${deletedRh.rhRegId} at ${formatedLocalDate(deletedRh.rhProvidedDate)} in project ${deletedRh.rhProject}`, // action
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

export async function deleteRhs(input: { ids: number[] }) {
  try {
    const deletedRhs = await prisma.rh.updateMany({
      where: {
        id: {
          in: input.ids,
        },
      },
      data: { rhStatus: 3 },
    });

    if (deletedRhs) {
      try {
        await logUserAction(
          `RH delete many by ID : ${input.ids}`, // action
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

export async function getChunkedRhs(input: { chunkSize?: number } = {}) {
  try {
    const chunkSize = input.chunkSize ?? 1000;

    let totalRhs = 0;
    await prisma.rh.count().then((count) => {
      totalRhs = count;
    });

    const totalChunks = Math.ceil(totalRhs / chunkSize);

    let chunkedRhs;

    for (let i = 0; i < totalChunks; i++) {
      chunkedRhs = await prisma.rh
        .findMany({
          take: chunkSize,
          skip: i * chunkSize,
        })
        .then((rhs) =>
          rhs.map((rh) => ({
            ...rh,
          }))
        );
    }

    return {
      data: chunkedRhs,
      error: null,
    };
  } catch (err) {
    return {
      data: null,
      error: getErrorMessage(err),
    };
  }
}
