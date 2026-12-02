'use server';

import { unstable_noStore as noStore, revalidatePath } from 'next/cache';
import { getErrorMessage } from '@/lib/handle-error';
import prisma from '@/prisma/client';
import { CreateMedopdSchema } from './validations';
import { Medopd } from '@/types';
import { getSexValue, KDHWORGCODE, MEDOPD } from '@/lib/constants';
import { formatedLocalDate } from '@/lib/utils';
import { endOfDay, parseISO, startOfDay } from 'date-fns';
import { authSession, logUserAction } from '@/lib/serverUtils';
import { labService } from '@/lib/service';

export async function createMedopd(input: CreateMedopdSchema) {
  noStore();
  const authUser = await authSession();
  try {
    const {
      gmRegId,
      gmAge,
      gmProvidedDate,
      gmType,
      gmDonor,
      gmOrg,
      gmProject,
      gmTsp,
      gmPlace,
      gmVillage,
      gmOtherVillage,
      gmLate,
      gmProviderName,
      gmProviderPosition,
      // gmUsrLogin,
      gmWt,
      gmHt,
      gmBp,
      gmPr,
      gmRr,
      gmTemp,
      gmP,
      gmA,
      gmHe,
      gmGmType,
      gmPreg,
      gmLab,
      gmOtherDx,
      gmDx1,
      gmDx2,
      gmDx3,
      gmComplaint,
      gmProcedure,
      gmTx,
      gmOutcome,
      gmRefTo,
      gmRefToOther,
      gmRefReason,
      gmDeathReason,
      gmAgeUnit,
      // gmSs,
      // gmPe,
      gmTempUnit,
      // gmHepb,
      gmClnId,
      // gmInsert,
      // gmUpdate,
      // gmStatus,
      // gmSync,
      gmRemark,
      // gmMuac,
      // gmDxStatus,
      // gmMigrant,
      gmIdp,
      gmDSee,
      gmDHear,
      gmDWalk,
      gmDRembr,
      gmDWash,
      gmDCommu,
      // gmLacMother,
      gmDisability,
      gmDiarrhoea,
      gmPneumonia,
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
      // labSsource,
      labOther,
      labRbs,
    } = input;

    // Get projectId from VillageOrgProj based on selected clinic
    const villageOrgProj = await prisma.villageOrgProj.findFirst({
      where: { clnCode: gmClnId },
      select: { projCode: true },
    });
    const projectId = villageOrgProj?.projCode || '';

    if (!projectId) {
      return {
        data: null,
        error: 'Project not found for selected clinic. Please check clinic configuration.',
      };
    }

    const gm = await prisma.medOpd.findFirst({
      where: {
        gmRegId: gmRegId,
        gmProvidedDate: {
          gte: startOfDay(parseISO(formatedLocalDate(gmProvidedDate))),
          lte: endOfDay(parseISO(formatedLocalDate(gmProvidedDate))),
        },
      },
    });
    if (gm) {
      return {
        data: null,
        error: 'Medopd Service Already taken today.',
      };
    }
    //check on server side
    const patient = await prisma.patient.findFirst({
      where: { regId: gmRegId },
    });

    if (!patient) {
      return {
        data: null,
        error: 'Patient not Found',
      };
    }

    const newMedopd = await prisma.medOpd.create({
      data: {
        gmRegId,
        gmAge,
        gmProvidedDate: formatedLocalDate(gmProvidedDate),
        gmType,
        gmDonor,
        gmOrg: KDHWORGCODE,
        gmProject: projectId,
        gmTsp,
        gmPlace,
        gmVillage,
        gmOtherVillage: gmVillage === 'OTH-001-VIL-001' ? gmOtherVillage : null,
        gmLate,
        gmProviderName,
        gmProviderPosition,
        gmUsrLogin: authUser?.user?.name,
        gmWt,
        gmHt,
        gmBp,
        gmPr,
        gmRr,
        gmTemp,
        gmP,
        gmA,
        gmHe,
        gmGmType: MEDOPD,
        gmPreg,
        gmLab,
        gmOtherDx,
        gmDx1: gmDx1 ? gmDx1 : null,
        gmDx2: gmDx2 ? gmDx2 : null,
        gmDx3: gmDx3 ? gmDx3 : null,
        gmComplaint,
        gmProcedure,
        gmTx,
        gmOutcome,
        gmRefTo,
        gmRefToOther,
        gmRefReason,
        gmDeathReason,
        gmAgeUnit,
        // gmSs,
        // gmPe,
        gmTempUnit: gmTemp ? gmTempUnit : null,
        // gmHepb,
        gmClnId,
        gmInsert: new Date(),
        gmUpdate: new Date(),
        gmStatus: 1,
        // gmSync,
        gmRemark,
        // gmMuac,
        // gmDxStatus,
        // gmMigrant,
        gmIdp,
        gmDSee,
        gmDHear,
        gmDWalk,
        gmDRembr,
        gmDWash,
        gmDCommu,
        // gmLacMother,
        gmDisability,
        gmDiarrhoea,
        gmPneumonia,
      },
    });

    const labData = {
      labRegId: gmRegId,
      labProvidedDate: formatedLocalDate(gmProvidedDate),
      labPlace: gmPlace,
      labVillage: gmVillage,
      id: newMedopd.id,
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
      labSsource: 'medopd',
      labOther,
      labRbs,
      labTest: gmLab,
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

export async function updateMedopd(
  input: CreateMedopdSchema & { id: number } & { labId: number }
) {
  const authUser = await authSession();
  noStore();

  const {
    id,
    gmRegId,
    gmAge,
    gmProvidedDate,
    gmType,
    gmDonor,
    gmOrg,
    gmProject,
    gmTsp,
    gmPlace,
    gmVillage,
    gmOtherVillage,
    gmLate,
    gmProviderName,
    gmProviderPosition,
    // gmUsrLogin,
    gmWt,
    gmHt,
    gmBp,
    gmPr,
    gmRr,
    gmTemp,
    gmP,
    gmA,
    gmHe,
    gmGmType,
    gmPreg,
    gmLab,
    gmOtherDx,
    gmDx1,
    gmDx2,
    gmDx3,
    gmComplaint,
    gmProcedure,
    gmTx,
    gmOutcome,
    gmRefTo,
    gmRefToOther,
    gmRefReason,
    gmDeathReason,
    gmAgeUnit,
    // gmSs,
    // gmPe,
    gmTempUnit,
    // gmHepb,
    gmClnId,
    // gmInsert,
    // gmUpdate,
    // gmStatus,
    // gmSync,
    gmRemark,
    // gmMuac,
    // gmDxStatus,
    // gmMigrant,
    gmIdp,
    gmDSee,
    gmDHear,
    gmDWalk,
    gmDRembr,
    gmDWash,
    gmDCommu,
    // gmLacMother,
    gmDisability,
    gmDiarrhoea,
    gmPneumonia,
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
      where: { clnCode: gmClnId },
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
    await prisma.medOpd.update({
      where: { id: id },
      data: {
        gmRegId,
        gmAge,
        gmProvidedDate: formatedLocalDate(gmProvidedDate),
        gmType,
        gmDonor,
        gmOrg: KDHWORGCODE,
        gmProject: projectId,
        gmTsp,
        gmPlace,
        gmVillage,
        gmOtherVillage: gmVillage === 'OTH-001-VIL-001' ? gmOtherVillage : null,
        gmLate,
        gmProviderName,
        gmProviderPosition,
        gmUsrLogin: authUser?.user?.name,
        gmWt,
        gmHt,
        gmBp,
        gmPr,
        gmRr,
        gmTemp,
        gmP,
        gmA,
        gmHe,
        gmGmType: MEDOPD,
        gmPreg,
        gmLab,
        gmOtherDx,
        gmDx1: gmDx1 ? gmDx1 : null,
        gmDx2: gmDx2 ? gmDx2 : null,
        gmDx3: gmDx3 ? gmDx3 : null,
        gmComplaint,
        gmProcedure,
        gmTx,
        gmOutcome,
        gmRefTo,
        gmRefToOther,
        gmRefReason,
        gmDeathReason,
        gmAgeUnit,
        // gmSs,
        // gmPe,
        gmTempUnit: gmTemp ? gmTempUnit : null,
        // gmHepb,
        gmClnId,
        // gmInsert,
        gmUpdate: new Date(),
        gmStatus: 2,
        // gmSync,
        gmRemark,
        // gmMuac,
        // gmDxStatus,
        // gmMigrant,
        gmIdp,
        gmDSee,
        gmDHear,
        gmDWalk,
        gmDRembr,
        gmDWash,
        gmDCommu,
        // gmLacMother,
        gmDisability,
        gmDiarrhoea,
        gmPneumonia,
      },
    });
    const labData = {
      id: labId,
      labRegId: gmRegId,
      labProvidedDate: formatedLocalDate(gmProvidedDate),
      labPlace: gmPlace,
      labVillage: gmVillage,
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
      labSsource: 'medopd',
      labOther,
      labRbs,
      labTest: gmLab,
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

export async function updateMedopds(input: { ids: number[]; gm: Medopd }) {
  noStore();
  try {
    await prisma.medOpd.updateMany({
      where: {
        id: {
          in: input.ids,
        },
      },
      data: {
        ...input.gm,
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

export async function deleteMedopd(input: { id: string }) {
  try {
    const deletedMedopd = await prisma.medOpd.update({
      where: {
        id: +input.id,
      },
      data: { gmStatus: 3 },
    });

    if (deletedMedopd) {
      try {
        await logUserAction(
          `MED delete ${deletedMedopd.gmRegId} at ${formatedLocalDate(deletedMedopd.gmProvidedDate)} in project ${deletedMedopd.gmProject}`, // action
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

export async function deleteMedopds(input: { ids: number[] }) {
  try {
    const deletedMedopds = await prisma.medOpd.updateMany({
      where: {
        id: {
          in: input.ids,
        },
      },
      data: { gmStatus: 3 },
    });

    if (deletedMedopds) {
      try {
        await logUserAction(
          `MED delete many by ID : ${input.ids}`, // action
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

export async function getChunkedMedopds(input: { chunkSize?: number } = {}) {
  try {
    const chunkSize = input.chunkSize ?? 1000;

    let totalMedopds = 0;
    await prisma.medOpd.count().then((count) => {
      totalMedopds = count;
    });

    const totalChunks = Math.ceil(totalMedopds / chunkSize);

    let chunkedMedopds;

    for (let i = 0; i < totalChunks; i++) {
      chunkedMedopds = await prisma.gm
        .findMany({
          take: chunkSize,
          skip: i * chunkSize,
        })
        .then((gms) =>
          gms.map((gm) => ({
            ...gm,
          }))
        );
    }

    return {
      data: chunkedMedopds,
      error: null,
    };
  } catch (err) {
    return {
      data: null,
      error: getErrorMessage(err),
    };
  }
}
