'use server';

import { unstable_noStore as noStore, revalidatePath } from 'next/cache';
import { getErrorMessage } from '@/lib/handle-error';
import prisma from '@/prisma/client';
import { CreateCfrmSchema } from './validations';
import { Cfrm } from '@/types';
import { getSexValue, KDHWORGCODE } from '@/lib/constants';
import { formatedLocalDate } from '@/lib/utils';
import { endOfDay, parseISO, startOfDay } from 'date-fns';
import { authSession, getCookie, logUserAction } from '@/lib/serverUtils';

export async function createCfrm(input: CreateCfrmSchema) {
  const authUser = await authSession();
  const projectId = await getCookie('projectId');
  noStore();

  try {
    const {
      cfrmRegCode,
      cfrmFbPerson,
      cfrmFbPersonOther,
      cfrmFbDate,
      cfrmFbSex,
      cfrmFbAge,
      // cfrmFbAgeUnit,
      cfrmFbVillage,
      cfrmFbTsp,
      cfrmFbDiv,
      cfrmFbSatify1,
      cfrmFbSatify2,
      cfrmFbSatify3,
      cfrmFbSatifyDetail,
      cfrmFbDsee,
      cfrmFbDhear,
      cfrmFbDwalk,
      cfrmFbDcommu,
      cfrmFbDrembr,
      cfrmFbDwash,
      cfrmFbPersonCat1,
      cfrmFbPersonCat2,
      cfrmFbPersonCat2Other,
      cfrmFbPersonCat2Name,
      cfrmFbPersonCat2Contact,
      cfrmFbOpenerName,
      cfrmFbOpenerPosition,
      cfrmFbOpenerTsp,
      cfrmFbOpenerDiv,
      cfrmFbProject,
      cfrmFbOpenerDate,
      cfrmFbReslAct,
      cfrmFbReslPerson,
      cfrmFbRespMeth,
      cfrmFbRespMethO,
      cfrmFbComplaint,
      cfrmFbComplainOther,
      cfrmFbRecPerson,
      // cfrmFbUsrLogin,
      // cfrmFbInsert,
      // cfrmFbUpdate,
      // cfrmFbStatus,
      // cfrmFbSysnc,
      cfrmFbType1,
      cfrmFbType2,
      cfrmFbType3,
      cfrmFbType3Other,
      cfrmFbActDate,
      cfrmFbReslDate,
      cfrmFbOrg,
      cfrmFbComplaintPending,
      cfrmFbPorg,
    } = input;

    //check on server side

    await prisma.cfrm.create({
      data: {
        cfrmRegCode,
        cfrmFbPerson,
        cfrmFbPersonOther,
        cfrmFbDate: formatedLocalDate(cfrmFbDate),
        cfrmFbSex,
        cfrmFbAge,
        // cfrmFbAgeUnit,
        cfrmFbVillage,
        cfrmFbTsp,
        cfrmFbDiv,
        cfrmFbSatify1,
        cfrmFbSatify2,
        cfrmFbSatify3,
        cfrmFbSatifyDetail,
        cfrmFbDsee,
        cfrmFbDhear,
        cfrmFbDwalk,
        cfrmFbDcommu,
        cfrmFbDrembr,
        cfrmFbDwash,
        cfrmFbPersonCat1,
        cfrmFbPersonCat2,
        cfrmFbPersonCat2Other,
        cfrmFbPersonCat2Name,
        cfrmFbPersonCat2Contact,
        cfrmFbOpenerName,
        cfrmFbOpenerPosition,
        cfrmFbOpenerTsp,
        cfrmFbOpenerDiv,
        cfrmFbProject: projectId,
        cfrmFbOpenerDate: cfrmFbOpenerDate
          ? formatedLocalDate(cfrmFbOpenerDate)
          : null,
        cfrmFbReslAct,
        cfrmFbReslPerson,
        cfrmFbRespMeth,
        cfrmFbRespMethO,
        cfrmFbComplaint,
        cfrmFbComplainOther,
        cfrmFbRecPerson,
        cfrmFbUsrLogin: authUser?.user?.name,
        cfrmFbInsert: new Date(),
        cfrmFbUpdate: new Date(),
        cfrmFbStatus: 1,
        // cfrmFbSysnc,
        cfrmFbType1,
        cfrmFbType2,
        cfrmFbType3,
        cfrmFbType3Other,
        cfrmFbActDate: cfrmFbActDate ? formatedLocalDate(cfrmFbActDate) : null,
        cfrmFbReslDate: cfrmFbReslDate
          ? formatedLocalDate(cfrmFbReslDate)
          : null,
        cfrmFbOrg: KDHWORGCODE,
        cfrmFbComplaintPending,
        cfrmFbPorg: KDHWORGCODE,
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

export async function updateCfrm(
  input: CreateCfrmSchema & { id: number } & { labId: number }
) {
  const authUser = await authSession();
  const projectId = await getCookie('projectId');
  noStore();

  const {
    id,
    cfrmRegCode,
    cfrmFbPerson,
    cfrmFbPersonOther,
    cfrmFbDate,
    cfrmFbSex,
    cfrmFbAge,
    // cfrmFbAgeUnit,
    cfrmFbVillage,
    cfrmFbTsp,
    cfrmFbDiv,
    cfrmFbSatify1,
    cfrmFbSatify2,
    cfrmFbSatify3,
    cfrmFbSatifyDetail,
    cfrmFbDsee,
    cfrmFbDhear,
    cfrmFbDwalk,
    cfrmFbDcommu,
    cfrmFbDrembr,
    cfrmFbDwash,
    cfrmFbPersonCat1,
    cfrmFbPersonCat2,
    cfrmFbPersonCat2Other,
    cfrmFbPersonCat2Name,
    cfrmFbPersonCat2Contact,
    cfrmFbOpenerName,
    cfrmFbOpenerPosition,
    cfrmFbOpenerTsp,
    cfrmFbOpenerDiv,
    cfrmFbProject,
    cfrmFbOpenerDate,
    cfrmFbReslAct,
    cfrmFbReslPerson,
    cfrmFbRespMeth,
    cfrmFbRespMethO,
    cfrmFbComplaint,
    cfrmFbComplainOther,
    cfrmFbRecPerson,
    // cfrmFbUsrLogin,
    // cfrmFbInsert,
    // cfrmFbUpdate,
    // cfrmFbStatus,
    // cfrmFbSysnc,
    cfrmFbType1,
    cfrmFbType2,
    cfrmFbType3,
    cfrmFbType3Other,
    cfrmFbActDate,
    cfrmFbReslDate,
    cfrmFbOrg,
    cfrmFbComplaintPending,
    cfrmFbPorg,
  } = input;

  try {
    await prisma.cfrm.update({
      where: { id: id },
      data: {
        cfrmRegCode,
        cfrmFbPerson,
        cfrmFbPersonOther,
        cfrmFbDate: formatedLocalDate(cfrmFbDate),
        cfrmFbSex,
        cfrmFbAge,
        // cfrmFbAgeUnit,
        cfrmFbVillage,
        cfrmFbTsp,
        cfrmFbDiv,
        cfrmFbSatify1,
        cfrmFbSatify2,
        cfrmFbSatify3,
        cfrmFbSatifyDetail,
        cfrmFbDsee,
        cfrmFbDhear,
        cfrmFbDwalk,
        cfrmFbDcommu,
        cfrmFbDrembr,
        cfrmFbDwash,
        cfrmFbPersonCat1,
        cfrmFbPersonCat2,
        cfrmFbPersonCat2Other,
        cfrmFbPersonCat2Name,
        cfrmFbPersonCat2Contact,
        cfrmFbOpenerName,
        cfrmFbOpenerPosition,
        cfrmFbOpenerTsp,
        cfrmFbOpenerDiv,
        cfrmFbProject: projectId,
        cfrmFbOpenerDate: cfrmFbDate
          ? formatedLocalDate(cfrmFbOpenerDate)
          : null,
        cfrmFbReslAct,
        cfrmFbReslPerson,
        cfrmFbRespMeth,
        cfrmFbRespMethO,
        cfrmFbComplaint,
        cfrmFbComplainOther,
        cfrmFbRecPerson,
        cfrmFbUsrLogin: authUser?.user?.name,
        cfrmFbUpdate: new Date(),
        cfrmFbStatus: 2,
        // cfrmFbSysnc,
        cfrmFbType1,
        cfrmFbType2,
        cfrmFbType3,
        cfrmFbType3Other,
        cfrmFbActDate: cfrmFbActDate ? formatedLocalDate(cfrmFbActDate) : null,
        cfrmFbReslDate: cfrmFbReslDate
          ? formatedLocalDate(cfrmFbReslDate)
          : null,
        cfrmFbOrg: KDHWORGCODE,
        cfrmFbComplaintPending,
        cfrmFbPorg: KDHWORGCODE,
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

export async function updateCfrms(input: { ids: number[]; cfrm: Cfrm }) {
  noStore();
  try {
    await prisma.cfrm.updateMany({
      where: {
        id: {
          in: input.ids,
        },
      },
      data: {
        ...input.cfrm,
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

export async function deleteCfrm(input: { id: string }) {
  try {
    const deletedCfrm = await prisma.cfrm.update({
      where: {
        id: +input.id,
      },
      data: { cfrmFbStatus: 3 },
    });
    if (deletedCfrm) {
      try {
        await logUserAction(
          `CFRM delete ${deletedCfrm.cfrmRegCode} at ${deletedCfrm.cfrmFbDate}`, // action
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

export async function deleteCfrms(input: { ids: number[] }) {
  try {
    const deletedCfrms = await prisma.cfrm.updateMany({
      where: {
        id: {
          in: input.ids,
        },
      },
      data: { cfrmFbStatus: 3 },
    });

    if (deletedCfrms) {
      try {
        await logUserAction(
          `CFRM delete many by ID : ${input.ids}`, // action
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

export async function getChunkedCfrms(input: { chunkSize?: number } = {}) {
  try {
    const chunkSize = input.chunkSize ?? 1000;

    let totalCfrms = 0;
    await prisma.cfrm.count().then((count) => {
      totalCfrms = count;
    });

    const totalChunks = Math.ceil(totalCfrms / chunkSize);

    let chunkedCfrms;

    for (let i = 0; i < totalChunks; i++) {
      chunkedCfrms = await prisma.cfrm
        .findMany({
          take: chunkSize,
          skip: i * chunkSize,
        })
        .then((cfrms) =>
          cfrms.map((cfrm) => ({
            ...cfrm,
          }))
        );
    }

    return {
      data: chunkedCfrms,
      error: null,
    };
  } catch (err) {
    return {
      data: null,
      error: getErrorMessage(err),
    };
  }
}
