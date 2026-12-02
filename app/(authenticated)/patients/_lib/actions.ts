'use server';

import { unstable_noStore as noStore, revalidatePath } from 'next/cache';

import { customAlphabet } from 'nanoid';

import { getErrorMessage } from '@/lib/handle-error';

import prisma from '@/prisma/client';
import { CreatePatientSchema } from './validations';
import { Patient } from '@/types';
import { formatedLocalDate, hashPassword } from '@/lib/utils';
import { KDHWORGCODE } from '@/lib/constants';
import { authSession, getCookie, logUserAction } from '@/lib/serverUtils';

export async function createPatient(input: CreatePatientSchema) {
  const authUser = await authSession();
  noStore();
  try {
    const {
      regId,
      regName,
      regDate,
      // regOrg,
      regPlace,
      regVillage,
      regAge,
      regAgeUnit,
      regSex,
      regType,
      // regEdu,
      // regJob,
      regMarital,
      // regSpouse,
      regMother,
      regFather,
      regAddress,
      // regPh,
      regEthnic,
      regRefFrom,
      regRemark,
      // regUsrLogin,
      // regInsert,
      // regUpdate,
      // regStatus,
      // regSync,
      // regMigrant,
      // regIdp,
      // regDsee,
      // regDhear,
      // regDwalk,
      // regDrembr,
      // regDwash,
      // regDcommu,
      // regEthnicO,
      // regDisability,
    } = input;
    // Get projectId from VillageOrgProj based on selected clinic
    const villageOrgProj = await prisma.villageOrgProj.findFirst({
      where: { villageCode: regVillage },
      select: { projCode: true },
    });
    const projectId = villageOrgProj?.projCode || '';

    if (!projectId) {
      return {
        data: null,
        error: 'Project not found for selected clinic. Please check clinic configuration.',
      };
    }

    // Check if patient with this regId already exists
    const existingPatient = await prisma.patient.findFirst({
      where: { regId: regId },
    });
    console.log(existingPatient);
    if (existingPatient) {
      console.log('return with message')
      return {
        data: null,
        error: `Patient with ID "${regId}" already exists.`,
      };
    }

    const patient = await prisma.patient.create({
      data: {
        regId,
        regName,
        regDate: formatedLocalDate(regDate),
        regOrg: KDHWORGCODE,
        regPlace,
        regVillage,
        regAge,
        regAgeUnit,
        regSex,
        regType,
        // regEdu,
        regJob: projectId,
        regMarital,
        // regSpouse,
        regMother,
        regFather,
        regAddress,
        // regPh,
        regEthnic,
        regRefFrom,
        regRemark,
        regUsrLogin: authUser?.user?.name,
        regInsert: new Date(),
        regUpdate: new Date(),
        regStatus: 1,
        // regSync,
        // regMigrant,
        // regIdp,
        // regDsee,
        // regDhear,
        // regDwalk,
        // regDrembr,
        // regDwash,
        // regDcommu,
        // regEthnicO,
        // regDisability,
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

export async function updatePatient(
  input: CreatePatientSchema & { id: number }
) {
  noStore();

  try {
    await prisma.patient.update({
      where: { id: input.id },
      data: {
        ...input,
        regDate: formatedLocalDate(input.regDate),
        regUpdate: new Date(),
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

export async function updatePatients(input: {
  ids: number[];
  patient: Patient;
}) {
  noStore();
  try {
    await prisma.patient.updateMany({
      where: {
        id: {
          in: input.ids,
        },
      },
      data: {
        ...input.patient,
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

export async function deletePatient(input: { id: string }) {
  try {
    const deletePatient = await prisma.patient.update({
      where: { id: +input.id },
      data: { regStatus: 3 },
    });
    if (deletePatient) {
      try {
        await logUserAction(
          `REG delete ${deletePatient.regId} - Date ${deletePatient.regDate} - Name ${deletePatient.regName}`, // action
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

export async function deletePatients(input: { ids: number[] }) {
  try {
    const deletedPatients = await prisma.patient.updateMany({
      where: {
        id: {
          in: input.ids,
        },
      },
      data: { regStatus: 3 },
    });

    if (deletedPatients) {
      try {
        await logUserAction(
          `REG delete many by ID : ${input.ids}`, // action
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

export async function recoverRecord(input: {
  service:
    | 'patient'
    | 'anc'
    | 'delivery'
    | 'pnc'
    | 'fp'
    | 'rh'
    | 'gm'
    | 'medopd'
    | 'surgopd'
    | 'ipd';
  id: number;
  regId: string;
}) {
  const session = await authSession();
  noStore();

  const services = {
    anc: { model: 'anc', status: 'anStatus', reg: 'anRegId' },
    delivery: { model: 'delivery', status: 'deliStatus', reg: 'deliRegId' },
    pnc: { model: 'pnc', status: 'pnStatus', reg: 'pnRegId' },
    fp: { model: 'fp', status: 'fpStatus', reg: 'fpRegId' },
    rh: { model: 'rh', status: 'rhStatus', reg: 'rhRegId' },
    gm: { model: 'gm', status: 'gmStatus', reg: 'gmRegId' },
    medopd: { model: 'medOpd', status: 'gmStatus', reg: 'gmRegId' },
    surgopd: { model: 'surgOpd', status: 'gmStatus', reg: 'gmRegId' },
    ipd: { model: 'ipd', status: 'ipdStatus', reg: 'ipdRegId' },
  } as const;

  try {
    if (input.service === 'patient') {
      const patient = await prisma.patient.findFirst({
        where: { id: input.id, regId: input.regId, regStatus: 3 },
      });
      if (!patient) {
        return { data: null, error: 'Deleted patient was not found' };
      }
      await prisma.patient.update({
        where: { id: patient.id },
        data: { regStatus: 2 },
      });
    } else {
      const spec = services[input.service];
      const record = await (prisma as any)[spec.model].findFirst({
        where: {
          id: input.id,
          [spec.reg]: input.regId,
          [spec.status]: 3,
        },
      });
      if (!record) {
        return { data: null, error: 'Deleted record was not found' };
      }
      await (prisma as any)[spec.model].update({
        where: { id: input.id },
        data: { [spec.status]: 2 },
      });
    }

    const loginName = session.user.username;
    const actor = loginName
      ? await prisma.user.findFirst({ where: { userName: loginName } })
      : await prisma.user.findFirst({
          where: { userFullName: session.user.name ?? '' },
        });
    if (actor) {
      await prisma.userActionRecord.create({
        data: {
          userId: actor.userId,
          userName: actor.userFullName ?? actor.userName ?? 'Known User',
          action: `Recover ${input.service} ${input.regId} id ${input.id}`,
          actionType: 'update',
        },
      });
    }

    revalidatePath(`/patients/${input.regId}`);
    return { data: null, error: null };
  } catch (err) {
    return { data: null, error: getErrorMessage(err) };
  }
}

export async function getChunkedPatients(input: { chunkSize?: number } = {}) {
  try {
    const chunkSize = input.chunkSize ?? 1000;

    let totalPatients = 0;
    await prisma.patient.count().then((count) => {
      totalPatients = count;
    });

    const totalChunks = Math.ceil(totalPatients / chunkSize);

    let chunkedPatients;

    for (let i = 0; i < totalChunks; i++) {
      chunkedPatients = await prisma.patient
        .findMany({
          take: chunkSize,
          skip: i * chunkSize,
        })
        .then((patients) =>
          patients.map((patient) => ({
            ...patient,
          }))
        );
    }

    return {
      data: chunkedPatients,
      error: null,
    };
  } catch (err) {
    return {
      data: null,
      error: getErrorMessage(err),
    };
  }
}
