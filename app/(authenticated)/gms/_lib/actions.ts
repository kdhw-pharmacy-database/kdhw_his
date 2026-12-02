'use server';

import { unstable_noStore as noStore, revalidatePath } from 'next/cache';
import { getErrorMessage } from '@/lib/handle-error';
import prisma from '@/prisma/client';
import { CreateGmSchema } from './validations';
import { Gm } from '@/types';
import { getSexValue, GM, KDHWORGCODE } from '@/lib/constants';
import {
  formatedLocalDate,
  calculateAge,
  isAgeTenYearsOrMore,
} from '@/lib/utils';
import { endOfDay, parseISO, startOfDay } from 'date-fns';
import { authSession, logUserAction } from '@/lib/serverUtils';
import { labService } from '@/lib/service';

export async function createGm(input: CreateGmSchema) {
  const authUser = await authSession();
  noStore();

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
      gmMuac,
      gmZScore,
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
        error:
          'Project not found for selected clinic. Please check clinic configuration.',
      };
    }

    // const gm = await prisma.gm.findFirst({
    //   where: {
    //     gmRegId: gmRegId,
    //     gmProvidedDate: {
    //       gte: startOfDay(parseISO(formatedLocalDate(gmProvidedDate))),
    //       lte: endOfDay(parseISO(formatedLocalDate(gmProvidedDate))),
    //     },
    //   },
    // });
    //     data: null,
    //     error: 'Gm Service Already taken today.',
    //   };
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

    // If patient is under 12, clear gmA (Abortion)
    const patientAge = calculateAge({
      regDate: patient.regDate,
      regAge: patient.regAge,
      regAgeUnit: patient.regAgeUnit,
      withUnit: true,
    });
    const safeGmA = isAgeTenYearsOrMore(patientAge) ? gmA : null;

    const newGm = await prisma.gm.create({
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
        gmA: safeGmA,
        gmHe,
        gmGmType,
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
        gmMuac,
        gmZScore,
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
    //   data:
    const labData = {
      labRegId: gmRegId,
      labProvidedDate: formatedLocalDate(gmProvidedDate),
      labPlace: gmPlace,
      labVillage: gmVillage,
      id: newGm.id,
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
      labSsource: 'gm',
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

export async function updateGm(
  input: CreateGmSchema & { id: number } & { labId: number }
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
    // gmStatus:1,
    // gmSync,
    gmRemark,
    gmMuac,
    gmZScore,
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
      error:
        'Project not found for selected clinic. Please check clinic configuration.',
    };
  }

  // Check patient age for gmA (Abortion) field
  const patient = await prisma.patient.findFirst({
    where: { regId: gmRegId },
  });
  const updatePatientAge = patient
    ? calculateAge({
        regDate: patient.regDate,
        regAge: patient.regAge,
        regAgeUnit: patient.regAgeUnit,
        withUnit: true,
      })
    : '';
  const safeGmAUpdate = isAgeTenYearsOrMore(updatePatientAge) ? gmA : null;

  try {
    await prisma.gm.update({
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
        gmA: safeGmAUpdate,
        gmHe,
        gmGmType,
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
        gmMuac,
        gmZScore,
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
      labSsource: 'gm',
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

export async function updateGms(input: { ids: number[]; gm: Gm }) {
  noStore();
  try {
    await prisma.gm.updateMany({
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

export async function deleteGm(input: { id: string }) {
  try {
    const deletedGm = await prisma.gm.update({
      where: {
        id: +input.id,
      },
      data: { gmStatus: 3 },
    });

    if (deletedGm) {
      try {
        await logUserAction(
          `GM delete ${deletedGm.gmRegId} at ${formatedLocalDate(deletedGm.gmProvidedDate)} in project ${deletedGm.gmProject}`, // action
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

export async function deleteGms(input: { ids: number[] }) {
  try {
    const deletedGms = await prisma.gm.updateMany({
      where: {
        id: {
          in: input.ids,
        },
      },
      data: { gmStatus: 3 },
    });

    if (deletedGms) {
      try {
        await logUserAction(
          `GM delete many by ID : ${input.ids}`, // action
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

export async function getChunkedGms(input: { chunkSize?: number } = {}) {
  try {
    const chunkSize = input.chunkSize ?? 1000;

    let totalGms = 0;
    await prisma.gm.count().then((count) => {
      totalGms = count;
    });

    const totalChunks = Math.ceil(totalGms / chunkSize);

    let chunkedGms;

    for (let i = 0; i < totalChunks; i++) {
      chunkedGms = await prisma.gm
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
      data: chunkedGms,
      error: null,
    };
  } catch (err) {
    return {
      data: null,
      error: getErrorMessage(err),
    };
  }
}
