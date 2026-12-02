'use server';

import { unstable_noStore as noStore, revalidatePath } from 'next/cache';
import { getErrorMessage } from '@/lib/handle-error';
import prisma from '@/prisma/client';
import { CreateIpdSchema } from './validations';
import { Ipd } from '@/types';
import { getSexValue, KDHWORGCODE } from '@/lib/constants';
import { formatedLocalDate } from '@/lib/utils';
import { endOfDay, parseISO, startOfDay } from 'date-fns';
import { authSession, logUserAction } from '@/lib/serverUtils';
import { labService } from '@/lib/service';

export async function createIpd(input: CreateIpdSchema) {
  noStore();
  const authUser = await authSession();
  try {
    const {
      ipdRegId,
      ipdProvidedDate,
      ipdAge,
      ipdBedNo,
      ipdDonor,
      ipdOrg,
      ipdProject,
      ipdTsp,
      ipdVillage,
      ipdOtherVillage,
      ipdLate,
      ipdPlace,
      ipdProviderPosition,
      // ipdType,
      ipdProviderName,
      ipdAddress,
      // ipdUsrLogin,
      ipdComplaint,
      ipdLab,
      ipdDx,
      ipdDx1,
      ipdDx2,
      ipdDx3,
      ipdOtherDx,
      ipdOutcomeDate,
      ipdOutcome,
      ipdRefTo,
      ipdRefToOther,
      ipdDeathReason,
      ipdRefReason,
      ipdAgeUnit,
      ipdClnId,
      // ipdInsert,
      // ipdUpdate,
      // ipdStatus,
      // ipdSync,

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
      where: { clnCode: ipdClnId },
      select: { projCode: true },
    });
    const projectId = villageOrgProj?.projCode || '';

    if (!projectId) {
      return {
        data: null,
        error: 'Project not found for selected clinic. Please check clinic configuration.',
      };
    }

    const ipd = await prisma.ipd.findFirst({
      where: {
        ipdRegId: ipdRegId,
        ipdProvidedDate: {
          gte: startOfDay(parseISO(formatedLocalDate(ipdProvidedDate))),
          lte: endOfDay(parseISO(formatedLocalDate(ipdProvidedDate))),
        },
      },
    });
    if (ipd) {
      return {
        data: null,
        error: 'Ipd Service Already taken today.',
      };
    }
    //check on server side
    const patient = await prisma.patient.findFirst({
      where: { regId: ipdRegId },
    });

    if (!patient) {
      return {
        data: null,
        error: 'Patient not Found',
      };
    }

    const newIpd = await prisma.ipd.create({
      data: {
        ipdRegId,
        ipdProvidedDate: formatedLocalDate(ipdProvidedDate),
        ipdAge,
        ipdBedNo,
        ipdDonor,
        ipdOrg: KDHWORGCODE,
        ipdProject: projectId,
        ipdTsp,
        ipdVillage,
        ipdOtherVillage: ipdVillage === 'OTH-001-VIL-001' ? ipdOtherVillage : null,
        ipdLate,
        ipdPlace,
        ipdProviderPosition,
        // ipdType,
        ipdProviderName,
        ipdAddress,
        ipdUsrLogin: authUser?.user?.name,
        ipdComplaint,
        ipdLab,
        ipdDx,
        ipdDx1: ipdDx1 ? ipdDx1 : null,
        ipdDx2: ipdDx2 ? ipdDx2 : null,
        ipdDx3: ipdDx3 ? ipdDx2 : null,
        ipdOtherDx,
        ipdOutcomeDate: ipdOutcomeDate
          ? formatedLocalDate(ipdOutcomeDate)
          : null,
        ipdOutcome,
        ipdRefTo,
        ipdRefToOther,
        ipdDeathReason,
        ipdRefReason,
        ipdAgeUnit,
        ipdClnId,
        ipdInsert: new Date(),
        ipdUpdate: new Date(),
        ipdStatus: 1,
        // ipdSync,
      },
    });
    const labData = {
      labRegId: ipdRegId,
      labProvidedDate: formatedLocalDate(ipdProvidedDate),
      labPlace: ipdPlace,
      labVillage: ipdVillage,
      id: newIpd.id,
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
      labSsource: 'ipd',
      labOther,
      labRbs,
      labTest: ipdLab,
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

export async function updateIpd(
  input: CreateIpdSchema & { id: number } & { labId: number }
) {
  noStore();
  const authUser = await authSession();
  const {
    id,
    ipdRegId,
    ipdProvidedDate,
    ipdAge,
    ipdBedNo,
    ipdDonor,
    ipdOrg,
    ipdProject,
    ipdTsp,
    ipdVillage,
    ipdOtherVillage,
    ipdLate,
    ipdPlace,
    ipdProviderPosition,
    // ipdType,
    ipdProviderName,
    ipdAddress,
    // ipdUsrLogin,
    ipdComplaint,
    ipdLab,
    ipdDx,
    ipdDx1,
    ipdDx2,
    ipdDx3,
    ipdOtherDx,
    ipdOutcomeDate,
    ipdOutcome,
    ipdRefTo,
    ipdRefToOther,
    ipdDeathReason,
    ipdRefReason,
    ipdAgeUnit,
    ipdClnId,
    // ipdInsert,
    // ipdUpdate,
    // ipdStatus,
    // ipdSync,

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
      where: { clnCode: ipdClnId },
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
    await prisma.ipd.update({
      where: { id: id },
      data: {
        ipdRegId,
        ipdProvidedDate: formatedLocalDate(ipdProvidedDate),
        ipdAge,
        ipdBedNo,
        ipdDonor,
        ipdOrg: KDHWORGCODE,
        ipdProject: projectId,
        ipdTsp,
        ipdVillage,
        ipdOtherVillage: ipdVillage === 'OTH-001-VIL-001' ? ipdOtherVillage : null,
        ipdLate,
        ipdPlace,
        ipdProviderPosition,
        // ipdType,
        ipdProviderName,
        ipdAddress,
        ipdUsrLogin: authUser?.user?.name,
        ipdComplaint,
        ipdLab,
        ipdDx,
        ipdDx1: ipdDx1 ? ipdDx1 : null,
        ipdDx2: ipdDx2 ? ipdDx2 : null,
        ipdDx3: ipdDx3 ? ipdDx2 : null,
        ipdOtherDx,
        ipdOutcomeDate: ipdOutcomeDate
          ? formatedLocalDate(ipdOutcomeDate)
          : null,
        ipdOutcome,
        ipdRefTo,
        ipdRefToOther,
        ipdDeathReason,
        ipdRefReason,
        ipdAgeUnit,
        ipdClnId,
        // ipdInsert ,
        ipdUpdate: new Date(),
        ipdStatus: 2,
        // ipdSync,
      },
    });

    const labData = {
      labRegId: ipdRegId,
      labProvidedDate: formatedLocalDate(ipdProvidedDate),
      labPlace: ipdPlace,
      labVillage: ipdVillage,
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
      labSsource: 'ipd',
      labOther,
      labRbs,
      labTest: ipdLab,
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

export async function updateIpds(input: { ids: number[]; ipd: Ipd }) {
  noStore();
  try {
    await prisma.ipd.updateMany({
      where: {
        id: {
          in: input.ids,
        },
      },
      data: {
        ...input.ipd,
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

export async function deleteIpd(input: { id: string }) {
  try {
    const deletedIpd = await prisma.ipd.update({
      where: {
        id: +input.id,
      },
      data: { ipdStatus: 3 },
    });

    if (deletedIpd) {
      try {
        await logUserAction(
          `IPD delete ${deletedIpd.ipdRegId} at ${formatedLocalDate(deletedIpd.ipdProvidedDate)} in project ${deletedIpd.ipdProject}`, // action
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

export async function deleteIpds(input: { ids: number[] }) {
  try {
    const deletedIpds = await prisma.ipd.updateMany({
      where: {
        id: {
          in: input.ids,
        },
      },
      data: { ipdStatus: 3 },
    });
    if (deletedIpds) {
      try {
        await logUserAction(
          `IPD delete many by ID : ${input.ids}`, // action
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

export async function getChunkedIpds(input: { chunkSize?: number } = {}) {
  try {
    const chunkSize = input.chunkSize ?? 1000;

    let totalIpds = 0;
    await prisma.ipd.count().then((count) => {
      totalIpds = count;
    });

    const totalChunks = Math.ceil(totalIpds / chunkSize);

    let chunkedIpds;

    for (let i = 0; i < totalChunks; i++) {
      chunkedIpds = await prisma.ipd
        .findMany({
          take: chunkSize,
          skip: i * chunkSize,
        })
        .then((ipds) =>
          ipds.map((ipd) => ({
            ...ipd,
          }))
        );
    }

    return {
      data: chunkedIpds,
      error: null,
    };
  } catch (err) {
    return {
      data: null,
      error: getErrorMessage(err),
    };
  }
}
