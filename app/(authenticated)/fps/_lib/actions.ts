'use server';

import { unstable_noStore as noStore, revalidatePath } from 'next/cache';
import { getErrorMessage } from '@/lib/handle-error';
import prisma from '@/prisma/client';
import { CreateFpSchema } from './validations';
import { Fp } from '@/types';
import { getSexValue, KDHWORGCODE } from '@/lib/constants';
import { formatedLocalDate, calculateAge, isAgeTenYearsOrMore } from '@/lib/utils';
import { endOfDay, parseISO, startOfDay } from 'date-fns';
import { authSession, logUserAction } from '@/lib/serverUtils';
import { labService } from '@/lib/service';

export async function createFp(input: CreateFpSchema) {
  const authUser = await authSession();
  noStore();

  try {
    const {
      fpRegId,
      fpProvidedDate,
      fpType,
      fpDonor,
      fpOrg,
      fpProject,
      fpTsp,
      fpPlace,
      fpVillage,
      fpOtherVillage,
      fpLate,
      fpProviderName,
      fpProviderPosition,
      fpWt,
      fpHt,
      fpBp,
      fpPr,
      fpRr,
      fpTemp,
      // fpFirstMens,
      // fpMarriage,
      // fpYoungestChild,
      // fpYoungestChildUnit,
      fpP,
      fpA,
      fpReason,
      // fpMensCycle,
      // fpMensPain,
      // fpVagBleeding,
      // fpPreference,
      // fpLmp,
      fpHisa,
      // fpSexualContact,
      // fpCurrentMethod,
      // fpCurrentMethodDur,
      fpCondomM,
      fpCondomF,
      fpDepo,
      fpCoc,
      fpPop,
      fpEc,
      fpImp3,
      fpImp4,
      fpImp5,
      fpIudCu,
      fpIudMulti,
      fpNa,
      // fpFuDate,
      fpRefImp,
      fpRefIud,
      fpRefTl,
      fpRefVt,
      fpCslFp,
      fpCslFer,
      fpCondomMbk,
      fpCondomFbk,
      fpEcBk,
      fpOutcome,
      fpRefTo,
      fpDeathReason,
      fpUsrLogin,
      fpLab,
      // fpInsert,
      fpOffMethod,
      fpRemark,
      fpAge,
      fpAgeUnit,
      fpTempUnit,
      fpClnId,
      fpDepoSc,
      // fpUpdate,
      // fpStatus,
      // fpSync,
      fpRemoval,
      fpRefReason,
      fpRefToOther,
      // fpImsc,
      // fpMigrant,
      fpIdp,
      fpDSee,
      fpDHear,
      fpDWalk,
      fpDRembr,
      fpDWash,
      fpDCommu,
      // fpPreg,
      // fpLacMother,
      fpDisability,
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
      where: { clnCode: fpClnId },
      select: { projCode: true },
    });
    const projectId = villageOrgProj?.projCode || '';

    if (!projectId) {
      return {
        data: null,
        error: 'Project not found for selected clinic. Please check clinic configuration.',
      };
    }

    const fp = await prisma.fp.findFirst({
      where: {
        fpRegId: fpRegId,
        fpProvidedDate: {
          gte: startOfDay(parseISO(formatedLocalDate(fpProvidedDate))),
          lte: endOfDay(parseISO(formatedLocalDate(fpProvidedDate))),
        },
      },
    });
    if (fp) {
      return {
        data: null,
        error: 'Fp Service Already taken today.',
      };
    }
    //check on server side
    const patient = await prisma.patient.findFirst({
      where: { regId: fpRegId },
    });

    if (!patient) {
      return {
        data: null,
        error: 'Patient not Found',
      };
    }

    // Check patient is female
    // if (patient.regSex !== getSexValue('Female')) {
    //   return {
    //     data: null,
    //     error: 'Patient must be Female for FP.',
    //   };
    // }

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

    const newFp = await prisma.fp.create({
      data: {
        fpRegId,
        fpProvidedDate: formatedLocalDate(fpProvidedDate),
        fpType,
        fpDonor,
        fpOrg: KDHWORGCODE,
        fpProject: projectId,
        fpTsp,
        fpPlace,
        fpVillage,
        fpOtherVillage: fpVillage === 'OTH-001-VIL-001' ? fpOtherVillage : null,
        fpLate,
        fpProviderName,
        fpProviderPosition,
        fpWt,
        fpHt,
        fpBp,
        fpPr,
        fpRr,
        fpTemp,
        // fpFirstMens,
        // fpMarriage,
        // fpYoungestChild,
        // fpYoungestChildUnit,
        fpP,
        fpA,
        fpReason,
        // fpMensCycle,
        // fpMensPain,
        // fpVagBleeding,
        // fpPreference,
        // fpLmp,
        fpHisa,
        // fpSexualContact,
        // fpCurrentMethod,
        // fpCurrentMethodDur,
        fpCondomM,
        fpCondomF,
        fpDepo,
        fpCoc,
        fpPop,
        fpEc,
        fpImp3: fpImp3 === 1 ? fpImp3 : null,
        fpImp4: fpImp4 === 1 ? fpImp4 : null,
        fpImp5: fpImp5 === 1 ? fpImp5 : null,
        fpIudCu: fpIudCu === 1 ? fpIudCu : null,
        fpIudMulti: fpIudMulti === 1 ? fpIudMulti : null,
        fpNa,
        // fpFuDate: formatedLocalDate(fpFuDate),
        fpRefImp,
        fpRefIud,
        fpRefTl,
        fpRefVt,
        fpCslFp,
        fpCslFer,
        fpCondomMbk,
        fpCondomFbk,
        fpEcBk,
        fpOutcome,
        fpRefTo,
        fpDeathReason,
        fpUsrLogin: authUser?.user?.name,
        fpLab,
        fpInsert: new Date(),
        fpOffMethod,
        fpRemark,
        fpAge,
        fpAgeUnit,
        fpTempUnit: fpTemp ? fpTempUnit : null,
        fpClnId,
        fpDepoSc,
        fpUpdate: new Date(),
        fpStatus: 1,
        // fpSync,
        fpRemoval,
        fpRefReason,
        fpRefToOther,
        // fpImsc,
        // fpMigrant,
        fpIdp,
        fpDSee,
        fpDHear,
        fpDWalk,
        fpDRembr,
        fpDWash,
        fpDCommu,
        // fpPreg,
        // fpLacMother,
        fpDisability,
      },
    });
    //   data: {

    //   },
    // });
    const labData = {
      labRegId: newFp.fpRegId,
      labProvidedDate: formatedLocalDate(fpProvidedDate),
      labPlace: fpPlace,
      labVillage: fpVillage,
      id: newFp.id,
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
      labSsource: 'fp',
      labOther,
      labRbs,
      labTest: fpLab,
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

export async function updateFp(
  input: CreateFpSchema & { id: number } & { labId: number }
) {
  noStore();
  const authUser = await authSession();
  const {
    id,
    fpRegId,
    fpProvidedDate,
    fpType,
    fpDonor,
    fpOrg,
    fpProject,
    fpTsp,
    fpPlace,
    fpVillage,
    fpOtherVillage,
    fpLate,
    fpProviderName,
    fpProviderPosition,
    fpWt,
    fpHt,
    fpBp,
    fpPr,
    fpRr,
    fpTemp,
    // fpFirstMens,
    // fpMarriage,
    // fpYoungestChild,
    // fpYoungestChildUnit,
    fpP,
    fpA,
    fpReason,
    // fpMensCycle,
    // fpMensPain,
    // fpVagBleeding,
    // fpPreference,
    // fpLmp,
    fpHisa,
    // fpSexualContact,
    // fpCurrentMethod,
    // fpCurrentMethodDur,
    fpCondomM,
    fpCondomF,
    fpDepo,
    fpCoc,
    fpPop,
    fpEc,
    fpImp3,
    fpImp4,
    fpImp5,
    fpIudCu,
    fpIudMulti,
    fpNa,
    // fpFuDate,
    fpRefImp,
    fpRefIud,
    fpRefTl,
    fpRefVt,
    fpCslFp,
    fpCslFer,
    fpCondomMbk,
    fpCondomFbk,
    fpEcBk,
    fpOutcome,
    fpRefTo,
    fpDeathReason,
    fpUsrLogin,
    fpLab,
    // fpInsert,
    fpOffMethod,
    fpRemark,
    fpAge,
    fpAgeUnit,
    fpTempUnit,
    fpClnId,
    fpDepoSc,
    // fpUpdate,
    // fpStatus,
    // fpSync,
    fpRemoval,
    fpRefReason,
    fpRefToOther,
    // fpImsc,
    // fpMigrant,
    fpIdp,
    fpDSee,
    fpDHear,
    fpDWalk,
    fpDRembr,
    fpDWash,
    fpDCommu,
    // fpPreg,
    // fpLacMother,
    fpDisability,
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
    where: { clnCode: fpClnId },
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
    await prisma.fp.update({
      where: { id: id },
      data: {
        fpRegId,
        fpProvidedDate: formatedLocalDate(fpProvidedDate),
        fpType,
        fpDonor,
        fpOrg: KDHWORGCODE,
        fpProject: projectId,
        fpTsp,
        fpPlace,
        fpVillage,
        fpOtherVillage: fpVillage === 'OTH-001-VIL-001' ? fpOtherVillage : null,
        fpLate,
        fpProviderName,
        fpProviderPosition,
        fpWt,
        fpHt,
        fpBp,
        fpPr,
        fpRr,
        fpTemp,
        // fpFirstMens,
        // fpMarriage,
        // fpYoungestChild,
        // fpYoungestChildUnit,
        fpP,
        fpA,
        fpReason,
        // fpMensCycle,
        // fpMensPain,
        // fpVagBleeding,
        // fpPreference,
        // fpLmp,
        fpHisa,
        // fpSexualContact,
        // fpCurrentMethod,
        // fpCurrentMethodDur,
        fpCondomM,
        fpCondomF,
        fpDepo,
        fpCoc,
        fpPop,
        fpEc,
        fpImp3: fpImp3 === 1 ? fpImp3 : null,
        fpImp4: fpImp4 === 1 ? fpImp4 : null,
        fpImp5: fpImp5 === 1 ? fpImp5 : null,
        fpIudCu: fpIudCu === 1 ? fpIudCu : null,
        fpIudMulti: fpIudMulti === 1 ? fpIudMulti : null,
        fpNa,
        // fpFuDate: formatedLocalDate(fpFuDate),
        fpRefImp,
        fpRefIud,
        fpRefTl,
        fpRefVt,
        fpCslFp,
        fpCslFer,
        fpCondomMbk,
        fpCondomFbk,
        fpEcBk,
        fpOutcome,
        fpRefTo,
        fpDeathReason,
        fpUsrLogin: authUser?.user?.name,
        fpLab,
        fpInsert: new Date(),
        fpOffMethod,
        fpRemark,
        fpAge,
        fpAgeUnit,
        fpTempUnit: fpTemp ? fpTempUnit : null,
        fpClnId,
        fpDepoSc,
        fpUpdate: new Date(),
        fpStatus: 2,
        // fpSync,
        fpRemoval,
        fpRefReason,
        fpRefToOther,
        // fpImsc,
        // fpMigrant,
        fpIdp,
        fpDSee,
        fpDHear,
        fpDWalk,
        fpDRembr,
        fpDWash,
        fpDCommu,
        // fpPreg,
        // fpLacMother,
        fpDisability,
      },
    });
    const labData = {
      id: labId,
      labRegId: fpRegId,
      labProvidedDate: formatedLocalDate(fpProvidedDate),
      labPlace: fpPlace,
      labVillage: fpVillage,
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
      labSsource: 'fp',
      labOther,
      labRbs,
      labTest: fpLab,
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

export async function updateFps(input: { ids: number[]; fp: Fp }) {
  noStore();
  try {
    await prisma.fp.updateMany({
      where: {
        id: {
          in: input.ids,
        },
      },
      data: {
        ...input.fp,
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

export async function deleteFp(input: { id: string }) {
  try {
    const deletedFp = await prisma.fp.update({
      where: {
        id: +input.id,
      },
      data: { fpStatus: 3 },
    });

    if (deletedFp) {
      try {
        await logUserAction(
          `FP delete ${deletedFp.fpRegId} at ${formatedLocalDate(deletedFp.fpProvidedDate)} in project ${deletedFp.fpProject}`, // action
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

export async function deleteFps(input: { ids: number[] }) {
  try {
    const deletedFps = await prisma.fp.updateMany({
      where: {
        id: {
          in: input.ids,
        },
      },
      data: { fpStatus: 3 },
    });

    if (deletedFps) {
      try {
        await logUserAction(
          `FP delete many by ID : ${input.ids}`, // action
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

export async function getChunkedFps(input: { chunkSize?: number } = {}) {
  try {
    const chunkSize = input.chunkSize ?? 1000;

    let totalFps = 0;
    await prisma.fp.count().then((count) => {
      totalFps = count;
    });

    const totalChunks = Math.ceil(totalFps / chunkSize);

    let chunkedFps;

    for (let i = 0; i < totalChunks; i++) {
      chunkedFps = await prisma.fp
        .findMany({
          take: chunkSize,
          skip: i * chunkSize,
        })
        .then((fps) =>
          fps.map((fp) => ({
            ...fp,
          }))
        );
    }

    return {
      data: chunkedFps,
      error: null,
    };
  } catch (err) {
    return {
      data: null,
      error: getErrorMessage(err),
    };
  }
}
