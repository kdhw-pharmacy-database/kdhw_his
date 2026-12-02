'use server';

import { unstable_noStore as noStore, revalidatePath } from 'next/cache';
import { getErrorMessage } from '@/lib/handle-error';
import prisma from '@/prisma/client';
import { CreateSurgopdSchema } from './validations';
import { Surgopd } from '@/types';
import { getSexValue, KDHWORGCODE, SURGOPD } from '@/lib/constants';
import { formatedLocalDate } from '@/lib/utils';
import { endOfDay, parseISO, startOfDay } from 'date-fns';
import { authSession, logUserAction } from '@/lib/serverUtils';
import { labService } from '@/lib/service';

export async function createSurgopd(input: CreateSurgopdSchema) {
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

    const gm = await prisma.surgOpd.findFirst({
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
        error: 'Surgopd Service Already taken today.',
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

    const newSurgopd = await prisma.surgOpd.create({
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
        gmGmType: SURGOPD,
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

    await labService({
      labRegId: gmRegId,
      labProvidedDate: formatedLocalDate(gmProvidedDate),
      labPlace: gmPlace,
      labVillage: gmVillage,
      id: newSurgopd.id,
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
      labSsource: 'surgopd',
      labOther,
      labRbs,
      labTest: gmLab,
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

export async function updateSurgopd(
  input: CreateSurgopdSchema & { id: number } & { labId: number }
) {
  noStore();
  const authUser = await authSession();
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
    await prisma.surgOpd.update({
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
        gmGmType: SURGOPD,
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

    await labService({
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
      labSsource: 'surgopd',
      labOther,
      labRbs,
      labTest: gmLab,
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

export async function updateSurgopds(input: { ids: number[]; gm: Surgopd }) {
  noStore();
  try {
    await prisma.surgOpd.updateMany({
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

export async function deleteSurgopd(input: { id: string }) {
  try {
    const deletedSurgopd = await prisma.surgOpd.update({
      where: {
        id: +input.id,
      },
      data: { gmStatus: 3 },
    });

    if (deletedSurgopd) {
      try {
        await logUserAction(
          `SURG delete ${deletedSurgopd.gmRegId} at ${formatedLocalDate(deletedSurgopd.gmProvidedDate)} in project ${deletedSurgopd.gmProject}`, // action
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

export async function deleteSurgopds(input: { ids: number[] }) {
  try {
    const deletedSurgopds = await prisma.surgOpd.updateMany({
      where: {
        id: {
          in: input.ids,
        },
      },
      data: { gmStatus: 3 },
    });
    if (deletedSurgopds) {
      try {
        await logUserAction(
          `SURG delete many by ID : ${input.ids}`, // action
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

export async function getChunkedSurgopds(input: { chunkSize?: number } = {}) {
  try {
    const chunkSize = input.chunkSize ?? 1000;

    let totalSurgopds = 0;
    await prisma.surgOpd.count().then((count) => {
      totalSurgopds = count;
    });

    const totalChunks = Math.ceil(totalSurgopds / chunkSize);

    let chunkedSurgopds;

    for (let i = 0; i < totalChunks; i++) {
      chunkedSurgopds = await prisma.gm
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
      data: chunkedSurgopds,
      error: null,
    };
  } catch (err) {
    return {
      data: null,
      error: getErrorMessage(err),
    };
  }
}
