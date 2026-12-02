'use server';

import { unstable_noStore as noStore, revalidatePath } from 'next/cache';
import { getErrorMessage } from '@/lib/handle-error';
import prisma from '@/prisma/client';
import { CreateAncSchema } from './validations';
import { Anc } from '@/types';
import { getSexValue, KDHWORGCODE } from '@/lib/constants';
import { formatedLocalDate, calculateAge, isAgeTenYearsOrMore } from '@/lib/utils';
import { endOfDay, parseISO, startOfDay } from 'date-fns';
import { authSession, logUserAction } from '@/lib/serverUtils';
import { labService } from '@/lib/service';

export async function createAnc(input: CreateAncSchema) {
  const authUser = await authSession();
  noStore();

  try {
    const {
      anRegId,
      anProvidedDate,
      // anType,
      anDonor,
      // anOrg,
      anProject,
      anTsp,
      anPlace,
      anVillage,
      anOtherVillage,
      anLate,
      anProviderName,
      anProviderPosition,
      // anUsrLogin,
      // anLmp,
      // anEdd,
      // anFirstMens,
      // anMarriage,
      // anYoungestChild,
      anG,
      anP,
      anA,
      anWt,
      anHt,
      anMuac,
      anBp,
      // anPr,
      // anRr,
      anTemp,
      anGp,
      anEdema,
      // anNoFetus,
      // anLie,
      // anPresentation,
      // anFundalHt,
      // anFhs,
      anOther,
      anLab,
      anFa,
      anFeSo4,
      anFc,
      anB1,
      anDeworm1,
      anTt1,
      anCdk,
      anNbk,
      // anDirectComplication,
      // anIndirectComplication,
      // anIndirectOther,
      anIndirectDx,
      anIndirectTx,
      anHe1,
      anHe2,
      anHe3,
      anHe4,
      anHe5,
      anHe6,
      anHe7,
      anHe8,
      anOutcome,
      anRefTo,
      anRefToOther,
      anRefReason,
      anDeathReason,
      anVisit,
      // anHe9,
      // anHe10,
      // anHe11,
      // anHe12,
      // anHe13,
      anFirstPreg,
      anHygKit,
      anB1Unit,
      anAge,
      anAgeUnit,
      // anVtCount,
      anTempUnit,
      // anVisitSkill,
      // anVisitTimingSkill,
      anDeworm2,
      anTt2,
      anClnId,
      // anInsert,
      // anUpdate,
      // anStatus,
      // anSync,
      // anVisitTiming,
      // anType2,
      // anMigrant,
      anIdp,
      anDsee,
      anDhear,
      anDwalk,
      anDrembr,
      anDwash,
      anDcommu,
      anDisability,
      anFaFeSo4,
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
      where: { clnCode: anClnId },
      select: { projCode: true },
    });
    const projectId = villageOrgProj?.projCode || '';

    if (!projectId) {
      return {
        data: null,
        error: 'Project not found for selected clinic. Please check clinic configuration.',
      };
    }

    const anc = await prisma.anc.findFirst({
      where: {
        anRegId: anRegId,
        anProvidedDate: {
          gte: startOfDay(parseISO(formatedLocalDate(anProvidedDate))),
          lte: endOfDay(parseISO(formatedLocalDate(anProvidedDate))),
        },
      },
    });
    if (anc) {
      return {
        data: null,
        error: 'Anc Service Already taken today.',
      };
    }
    //check on server side
    const patient = await prisma.patient.findFirst({
      where: { regId: anRegId, regSex: getSexValue('Female') },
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

    const insertedData = await prisma.anc.create({
      data: {
        anRegId,
        anProvidedDate: formatedLocalDate(anProvidedDate),
        // anType, //const
        anDonor, // order
        anOrg: KDHWORGCODE,
        anProject: projectId,
        anTsp,
        anPlace,
        anVillage,
        anOtherVillage: anVillage === 'OTH-001-VIL-001' ? anOtherVillage : null,
        anLate,
        anProviderName,
        anProviderPosition,
        anUsrLogin: authUser?.user?.name,
        // anLmp,
        // anEdd,
        // anFirstMens,
        // anMarriage,
        // anYoungestChild,
        anG,
        anP,
        anA,
        anWt,
        anHt,
        anMuac,
        anBp,
        // anPr,
        // anRr,
        anTemp,
        anGp,
        anEdema,
        // anNoFetus,
        // anLie,
        // anPresentation,
        // anFundalHt,
        // anFhs,
        anOther,
        anLab,
        anFa,
        anFeSo4,
        anFc,
        anB1,
        anDeworm1,
        anTt1,
        anCdk,
        anNbk,
        // anDirectComplication,
        // anIndirectComplication,
        // anIndirectOther,
        anIndirectDx,
        anIndirectTx,
        anHe1,
        anHe2,
        anHe3,
        anHe4,
        anHe5,
        anHe6,
        anHe7,
        anHe8,
        anOutcome,
        anRefTo,
        anRefToOther,
        anRefReason,
        anDeathReason,
        anVisit,
        // anHe9,
        // anHe10,
        // anHe11,
        // anHe12,
        // anHe13,
        anFirstPreg,
        anHygKit,
        anB1Unit,
        anAge,
        anAgeUnit,
        // anVtCount,
        anTempUnit: anTemp ? anTempUnit : null,
        // anVisitSkill,
        // anVisitTimingSkill,
        anDeworm2,
        anTt2,
        anClnId,
        anInsert: new Date(),
        anUpdate: new Date(),
        anStatus: 1,
        // anSync,
        // anVisitTiming,
        // anType2,
        // anMigrant,
        anIdp,
        anDsee,
        anDhear,
        anDwalk,
        anDrembr,
        anDwash,
        anDcommu,
        anDisability,
        anFaFeSo4,
      },
    });
    // ////console.log('Inserted Data id: ', insertedData.id);
    const labData = {
      id: insertedData.id,
      labRegId: anRegId,
      labProvidedDate: formatedLocalDate(anProvidedDate),
      labPlace: anPlace,
      labVillage: anVillage,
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
      labSsource: 'an',
      labOther,
      labRbs,
      labTest: anLab,
      labInsert: new Date(),
      labUpdate: new Date(),
      labOrg: KDHWORGCODE,
    };
    //create lab data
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

export async function updateAnc(
  input: CreateAncSchema & { id: number } & { labId: number }
) {
  noStore();
  const {
    id,
    anRegId,
    anDonor,
    anProject,
    anProvidedDate,
    anTsp,
    anPlace,
    anVillage,
    anOtherVillage,
    anLate,
    anProviderName,
    anProviderPosition,
    anG,
    anP,
    anA,
    anWt,
    anHt,
    anMuac,
    anBp,
    anTemp,
    anGp,
    anEdema,
    anOther,
    anFa,
    anFeSo4,
    anFc,
    anB1,
    anLab,
    anDeworm1,
    anTt1,
    anTt2,
    anCdk,
    anNbk,
    anIndirectDx,
    anIndirectTx,
    anHe1,
    anHe2,
    anHe3,
    anHe4,
    anHe5,
    anHe6,
    anHe7,
    anHe8,
    anOutcome,
    anRefTo,
    anRefToOther,
    anRefReason,
    anDeathReason,
    anVisit,
    anFirstPreg,
    anHygKit,
    anB1Unit,
    anAge,
    anAgeUnit,
    anTempUnit,
    anDeworm2,
    anClnId,
    anIdp,
    anDsee,
    anDhear,
    anDwalk,
    anDrembr,
    anDwash,
    anDcommu,
    anDisability,
    anFaFeSo4,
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
    where: { clnCode: anClnId },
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
    if (id)
      await prisma.anc.update({
        where: { id: id },
        data: {
          anRegId,
          anProvidedDate: formatedLocalDate(anProvidedDate),
          anTsp,
          anDonor,
          anOrg: KDHWORGCODE,
          anProject: projectId,
          anPlace,
          anVillage,
          anOtherVillage: anVillage === 'OTH-001-VIL-001' ? anOtherVillage : null,
          anLate,
          anProviderName,
          anProviderPosition,
          anG,
          anP,
          anA,
          anWt,
          anHt,
          anMuac,
          anBp,
          anTemp,
          anGp,
          anEdema,
          anOther,
          anLab,
          anFa,
          anFeSo4,
          anFc,
          anB1,
          anDeworm1,
          anTt1,
          anTt2,
          anCdk,
          anNbk,
          anIndirectDx,
          anIndirectTx,
          anHe1,
          anHe2,
          anHe3,
          anHe4,
          anHe5,
          anHe6,
          anHe7,
          anHe8,
          anOutcome,
          anRefTo,
          anRefToOther,
          anRefReason,
          anDeathReason,
          anVisit,
          anFirstPreg,
          anHygKit,
          anB1Unit,
          anAge,
          anAgeUnit,
          anTempUnit: anTemp ? anTempUnit : null,
          anDeworm2,
          anClnId,
          anStatus: 2,
          // anInsert: new Date(),
          anUpdate: new Date(),
          anIdp,
          anDsee,
          anDhear,
          anDwalk,
          anDrembr,
          anDwash,
          anDcommu,
          anDisability,
          anFaFeSo4,
        },
      });
    const labData = {
      id: labId,
      labRegId: anRegId,
      labProvidedDate: formatedLocalDate(anProvidedDate),
      labPlace: anPlace,
      labVillage: anVillage,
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
      labSsource: 'an',
      labOther,
      labRbs,
      labTest: anLab,
      labInsert: new Date(),
      labUpdate: new Date(),
      labOrg: KDHWORGCODE,
    };
    // lab update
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

export async function updateAncs(input: { ids: number[]; anc: Anc }) {
  noStore();
  try {
    await prisma.anc.updateMany({
      where: {
        id: {
          in: input.ids,
        },
      },
      data: {
        ...input.anc,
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

export async function deleteAnc(input: { id: string }) {
  try {
    const deleteAnc = await prisma.anc.update({
      where: { id: +input.id },
      data: { anStatus: 3 },
    });

    if (deleteAnc) {
      try {
        await logUserAction(
          `ANC delete ${deleteAnc.anRegId} at ${formatedLocalDate(deleteAnc.anProvidedDate)} in project ${deleteAnc.anProject}`, // action
          'delete' // actionType
        );
      } catch (error) {
        //console.error('Error logging user action:', error);
      }
    }

    // revalidatePath('/ancs');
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

export async function deleteAncs(input: { ids: number[] }) {
  try {
    const deleteAnc = await prisma.anc.updateMany({
      where: {
        id: {
          in: input.ids,
        },
      },
      data: { anStatus: 3 },
    });
    if (deleteAnc) {
      try {
        await logUserAction(
          `ANC delete many by ID : ${input.ids}`, // action
          'delete' // actionType
        );
      } catch (error) {
        //console.error('Error logging user action:', error);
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

export async function getChunkedAncs(input: { chunkSize?: number } = {}) {
  try {
    const chunkSize = input.chunkSize ?? 1000;

    let totalAncs = 0;
    await prisma.anc.count().then((count) => {
      totalAncs = count;
    });

    const totalChunks = Math.ceil(totalAncs / chunkSize);

    let chunkedAncs;

    for (let i = 0; i < totalChunks; i++) {
      chunkedAncs = await prisma.anc
        .findMany({
          take: chunkSize,
          skip: i * chunkSize,
        })
        .then((ancs) =>
          ancs.map((anc) => ({
            ...anc,
          }))
        );
    }

    return {
      data: chunkedAncs,
      error: null,
    };
  } catch (err) {
    return {
      data: null,
      error: getErrorMessage(err),
    };
  }
}
